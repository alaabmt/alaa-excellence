import copy
import json
import tempfile
import unittest
from pathlib import Path
from automation.agentic_publishing.candidate import fixture_spec
from automation.agentic_publishing.controller import Invalid,digest
from automation.agentic_publishing.handoff import GATE_NAMES,validate_build,validate_release,date_now,standards_hash

class HandoffTests(unittest.TestCase):
    def setUp(self):
        self.spec=fixture_spec()
        self.spec["slug"]="case-technical-test"
        self.spec["references"]=[{"title":"Primary fixture","url":"https://example.org/primary"},
                                 {"title":"Independent fixture","url":"https://example.org/independent"}]
        self.req={"action":"build","spec":self.spec,"standards_sha":standards_hash(Path.cwd()),
          "editorial":{"review_type":"ChatGPT editorial simulation; not human or institutional endorsement",
            "reviewed_at":date_now(),"insider_critique":"Fixture simulated critique, no actual publication.",
            "review_ar":"Synthetic editorial approval for structural test only.",
            "review_en":"Synthetic editorial approval for structural test only.",
            "gates":{g:{"result":"PASS","basis":"Synthetic evidence of field validation only."} for g in GATE_NAMES},
            "claims":[{"claim":"Fixture evidence claim text, not a factual assertion.","source":r["url"],
                       "source_type":t,"date":"2026-01-01","confidence":"high",
                       "limitation":"Synthetic limitation for offline validation.",
                       "verification_basis":"Synthetic source evidence for offline validation."}
                      for r,t in zip(self.spec["references"],("primary","independent"))]},
          "video":{"status":"searched_no_suitable_video","basis":"Synthetic fixture video disposition, no claim of actual search."}}
        self.release={"action":"release","slug":self.spec["slug"],"date":date_now(),
             "candidate_sha":"a"*40,"bundle_sha":"b"*64,"standards_sha":"c"*64,"build_run_id":123,
             "visual_review":{"ar":"PASS","en":"PASS","basis":"Synthetic review of both candidate covers."}}
    def test_build_contract(self):self.assertEqual(validate_build(self.req),self.spec["slug"])
    def test_bad_gate(self):
        self.req["editorial"]["gates"]["evidence"]["result"]="NOT VERIFIED"
        with self.assertRaises(Invalid):validate_build(self.req)
    def test_missing_independent(self):
        self.req["editorial"]["claims"][1]["source_type"]="primary"
        with self.assertRaises(Invalid):validate_build(self.req)
    def test_unreferenced_claim(self):
        self.req["editorial"]["claims"][0]["source"]="https://example.org/unknown"
        with self.assertRaises(Invalid):validate_build(self.req)
    def test_stale_standards(self):
        self.req["standards_sha"]="a"*64
        with self.assertRaises(Invalid):validate_build(self.req)
    def test_known_video_not_omitted(self):
        self.req["video"]["status"]="verified_video"
        with self.assertRaises(Invalid):validate_build(self.req)
    def test_fixture_rejected(self):
        self.req["spec"]["slug"]="case-synthetic-fixture"
        with self.assertRaises(Invalid):validate_build(self.req)
    def test_release_contract(self):self.assertEqual(validate_release(self.release),self.spec["slug"])
    def test_release_missing_visual(self):
        self.release["visual_review"]["ar"]="NOT VERIFIED"
        with self.assertRaises(Invalid):validate_release(self.release)
    def test_release_wrong_hash(self):
        self.release["candidate_sha"]="bad"
        with self.assertRaises(Invalid):validate_release(self.release)
    def test_release_wrong_date(self):
        self.release["date"]="2020-01-01"
        with self.assertRaises(Invalid):validate_release(self.release)

if __name__=="__main__":unittest.main()
