import copy
import tempfile
import subprocess
import unittest
from datetime import datetime, timezone
from pathlib import Path
from automation.agentic_publishing.controller import GitStore,Invalid
from automation.agentic_publishing.editorial import STANDARDS
from automation.agentic_publishing.candidate import fixture_spec,validate_spec,render
from automation.agentic_publishing.pilot import PilotAdapter,PilotController
from test_agentic_publishing_editorial import MockAPI,response

class PilotAPI(MockAPI):
    def __init__(self):
        super().__init__()
        self.spec=fixture_spec()
        self.spec["slug"]=self.research["slug"]
        self.spec["references"]=[{"title":"Synthetic reference","url":u} for u in self.urls]
        self.first_review="PASS"
        self.final_review="PASS"
        self.bad_reference=False
        self.missing_final_sources=False
    def __call__(self,payload):
        stage=payload["text"]["format"]["name"]
        if stage in ("assembly","revision"):
            self.requests.append(payload)
            spec=copy.deepcopy(self.spec)
            if self.bad_reference: spec["references"][0]["url"]="https://example.invalid/unknown"
            return response(spec)
        if stage in ("source_review","final_review"):
            self.requests.append(payload)
            status=self.first_review if stage=="source_review" else self.final_review
            return response({"result":status,"text":"Synthetic independent review","findings":[
                {"claim_index":i,"source":c["source"],"result":"SUPPORTED","basis":"Fixture evidence"}
                for i,c in enumerate(self.research["claims"])]},[] if stage=="final_review" and self.missing_final_sources else self.urls)
        return super().__call__(payload)

class PilotTests(unittest.TestCase):
    def setUp(self):
        td=tempfile.TemporaryDirectory()
        self.addCleanup(td.cleanup)
        path=Path(td.name)/"state"
        subprocess.run(["git","init","--bare","-q",str(path)],check=True)
        self.store=GitStore(path)
        self.api=PilotAPI()
        self.technical_calls=[]
        self.now=datetime.now(timezone.utc)
    def technical(self,spec):
        self.technical_calls.append(spec)
        return {"technical_result":"PASS","publication":"NOT APPLICABLE"}
    def run_pilot(self,budget=1000,**kw):
        adapter=PilotAdapter(self.api,model="fixture",standards=dict.fromkeys(STANDARDS,"Fixture standard"),
          publication_dates={},topics=[],reservation_microusd=100,technical=self.technical)
        return PilotController(self.store,adapter,budget_microusd=budget,clock=lambda:self.now).run("pilot",**kw)
    def test_complete_pilot_no_publication(self):
        s=self.run_pilot()
        self.assertEqual(s["status"],"pilot_candidate_ready")
        self.assertEqual(len(self.technical_calls),1)
        self.assertNotIn("publish",s["artifacts"])
        self.assertEqual(s["artifacts"]["final_review"]["data"]["source_status"],"MODEL_REVIEW_ONLY")
        self.assertEqual(len(self.api.requests),9)
    def test_bounded_revision(self):
        self.api.first_review="REVISION_REQUIRED"
        s=self.run_pilot()
        self.assertEqual(s["status"],"pilot_candidate_ready")
        self.assertEqual(len(self.api.requests),10)
    def test_assembly_unknown_reference_blocks(self):
        self.api.bad_reference=True
        self.assertEqual(self.run_pilot()["status"],"blocked")
        self.assertFalse(self.technical_calls)
    def test_final_review_missing_source_blocks(self):
        self.api.missing_final_sources=True
        self.assertEqual(self.run_pilot()["status"],"blocked")
        self.assertFalse(self.technical_calls)
    def test_final_review_failure_blocks(self):
        self.api.final_review="REVISION_REQUIRED"
        self.assertEqual(self.run_pilot()["status"],"blocked")
        self.assertFalse(self.technical_calls)
    def test_resume_after_assembly(self):
        s=self.run_pilot(stop_after="assembly")
        self.assertEqual(s["next_stage"],"source_review")
        self.assertEqual(self.run_pilot()["status"],"pilot_candidate_ready")
        self.assertEqual(len(self.api.requests),9)
    def test_invalid_candidate_slug(self):
        s=fixture_spec();s["slug"]="../../outside"
        with self.assertRaises(Invalid):validate_spec(s)
    def test_unsafe_reference(self):
        s=fixture_spec();s["references"][0]["url"]="javascript:alert(1)"
        with self.assertRaises(Invalid):validate_spec(s)
    def test_html_is_escaped(self):
        s=fixture_spec();s["ar"]["title"]='</script><script>alert(1)</script>'
        root=Path(__file__).resolve().parents[1]
        page=render(root,s,"ar")
        self.assertNotIn("<script>alert(1)</script>",page)
        self.assertIn("&lt;script&gt;alert(1)&lt;/script&gt;",page)

if __name__=="__main__":unittest.main()
