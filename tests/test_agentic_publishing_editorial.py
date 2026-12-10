import json
import subprocess
import tempfile
import unittest
from datetime import datetime, timezone
from pathlib import Path
from automation.agentic_publishing.controller import GitStore, Conflict, Invalid, ZERO, initial
from automation.agentic_publishing.editorial import (DraftAdapter,DraftController,ResponsesTransport,STANDARDS,DRAFT_STAGES,parse_response)
from automation.agentic_publishing.remote_store import RemoteGitStore

def bare(path):
    subprocess.run(["git","init","--bare","-q",str(path)],check=True)

def response(data, urls=()):
    return {"status":"completed","usage":{"input_tokens":100,"output_tokens":50},
            "output":[{"type":"message","content":[{"type":"output_text","text":json.dumps(data),
             "annotations":[{"type":"url_citation","url":url} for url in urls]}]}]}

class MockAPI:
    def __init__(self):
        self.requests=[]
        self.research={"eligible":True,"slug":"case-offline-draft",
           "reason":"fixture","youtube_search":"No suitable video in fixture",
           "claims":[{"claim":"Synthetic primary","source":"https://example.invalid/a",
                      "source_type":"primary","date":"2026-01-01","confidence":"high","limitation":"fixture"},
                     {"claim":"Synthetic independent","source":"https://example.invalid/b",
                      "source_type":"independent","date":"2026-01-01","confidence":"medium","limitation":"fixture"}]}
        self.urls=["https://example.invalid/a","https://example.invalid/b"]
        self.parity="PASS"
    def __call__(self,payload):
        self.requests.append(payload)
        stage=payload["text"]["format"]["name"]
        if stage=="research": return response(self.research,self.urls)
        if stage=="parity": return response({"result":self.parity,"text":"Fixture review"})
        return response({"text":"Fixture "+stage})

class DraftTests(unittest.TestCase):
    def setUp(self):
        temp=tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root=Path(temp.name)
        bare(self.root/"state")
        self.store=GitStore(self.root/"state")
        self.api=MockAPI()
        self.standards=dict.fromkeys(STANDARDS,"Fixture standard")
        self.dates={}
        self.now=datetime(2026,12,3,4,tzinfo=timezone.utc)
    def adapter(self):
        return DraftAdapter(self.api,model="fixture-model",standards=self.standards,
                            publication_dates=self.dates,topics=[],reservation_microusd=100)
    def run_draft(self,budget=600,**kw):
        return DraftController(self.store,self.adapter(),budget_microusd=budget,
                               clock=lambda:self.now).run("test",**kw)
    def test_full_draft_never_publishes(self):
        s=self.run_draft()
        self.assertEqual(s["status"],"draft_ready_for_review")
        self.assertEqual(set(s["artifacts"]),set(DRAFT_STAGES))
        self.assertEqual(len(self.api.requests),6)
        self.assertEqual(s["reserved_microusd"],600)
        self.assertEqual(s["artifacts"]["research"]["data"]["source_status"],"NOT VERIFIED")
        self.assertTrue(all(p["store"] is False for p in self.api.requests))
        self.assertEqual(self.api.requests[0]["tools"],[{"type":"web_search"}])
        self.assertEqual(self.api.requests[0]["max_tool_calls"],4)
        self.assertTrue(all("tools" not in p for p in self.api.requests[1:]))
    def test_zero_budget_no_network(self):
        self.assertEqual(self.run_draft(0)["status"],"blocked")
        self.assertEqual(self.api.requests,[])
    def test_partial_budget(self):
        s=self.run_draft(200)
        self.assertEqual(s["status"],"blocked")
        self.assertEqual(len(self.api.requests),2)
    def test_source_not_in_api_citations(self):
        self.api.urls=self.api.urls[:1]
        self.assertEqual(self.run_draft()["status"],"blocked")
        self.assertEqual(len(self.api.requests),1)
    def test_no_independent_source(self):
        self.api.research["claims"][1]["source_type"]="primary"
        self.assertEqual(self.run_draft()["status"],"blocked")
    def test_parity_requires_revision(self):
        self.api.parity="REVIEW_REQUIRED"
        self.assertEqual(self.run_draft()["status"],"blocked")
    def test_duplicate_date(self):
        self.dates["case-existing.html"]="2026-12-03"
        self.assertEqual(self.run_draft()["status"],"duplicate")
        self.assertEqual(self.api.requests,[])
    def test_duplicate_slug(self):
        self.dates["case-offline-draft.html"]="2026-12-02"
        self.assertEqual(self.run_draft()["status"],"blocked")
    def test_resume(self):
        self.assertEqual(self.run_draft(stop_after="research")["status"],"retry_waiting")
        self.assertEqual(self.run_draft()["status"],"draft_ready_for_review")
        self.assertEqual(len(self.api.requests),6)
    def test_changed_standards(self):
        self.run_draft(stop_after="research")
        self.standards["AGENTS.md"]="New fixture"
        self.assertEqual(self.run_draft()["status"],"blocked")
        self.assertEqual(len(self.api.requests),1)
    def test_live_requires_approval(self):
        with self.assertRaises(Invalid): ResponsesTransport("fixture")
    def test_incomplete_response(self):
        with self.assertRaises(Invalid): parse_response({"status":"incomplete"},"research")
    def test_refusal(self):
        with self.assertRaises(Invalid): parse_response({"status":"completed","output":[{"type":"message","content":[{"type":"refusal"}]}]},"research")
    def test_missing_standard(self):
        self.standards.pop("AGENTS.md")
        with self.assertRaises(Invalid): self.adapter()

class RemoteTests(unittest.TestCase):
    def setUp(self):
        temp=tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root=Path(temp.name)
        for name in ("remote","cache-a","cache-b"): bare(self.root/name)
        for name in ("cache-a","cache-b"):
            subprocess.run(["git","--git-dir",str(self.root/name),"remote","add","checkpoint",str(self.root/"remote")],check=True)
    def test_requires_private_confirmation(self):
        with self.assertRaises(Invalid): RemoteGitStore(self.root/"cache-a")
    def test_remote_checkpoint_and_stale_cas(self):
        a=RemoteGitStore(self.root/"cache-a",private_confirmed=True)
        b=RemoteGitStore(self.root/"cache-b",private_confirmed=True)
        self.assertEqual(a.read(),(None,ZERO))
        s,h=a.save(initial("2026-12-03","draft"),ZERO)
        self.assertEqual(b.read(),(s,h))
        s["reason"]="next checkpoint"
        newer,head=b.save(s,h)
        self.assertEqual(a.read(),(newer,head))
        with self.assertRaises(Conflict): a.save(s,h)

if __name__=="__main__": unittest.main()
