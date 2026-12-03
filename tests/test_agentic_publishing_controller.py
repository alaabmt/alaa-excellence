import copy
import subprocess
import tempfile
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

from automation.agentic_publishing.controller import (
    Controller, GitStore, STAGES, Conflict, Invalid, Transient, Uncertain, digest,
)
from automation.agentic_publishing.fixture import Fixture

class ControllerTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.repo = Path(self.tmp.name) / "checkpoint.git"
        subprocess.run(["git", "init", "--bare", "-q", str(self.repo)], check=True)
        self.store = GitStore(self.repo)
        self.now = datetime(2026, 12, 3, 4, tzinfo=timezone.utc)
        self.fixture = Fixture()
    def runner(self, **kw):
        return Controller(self.store, self.fixture, clock=lambda: self.now, **kw)
    def test_full_fixture(self):
        s = self.runner().run("a")
        self.assertEqual(s["status"], "fixture_completed")
        self.assertEqual(set(s["artifacts"]), set(STAGES))
        self.assertEqual(s["reserved_microusd"], 0)
        self.assertIsNone(s["lease"])
    def test_resume_new_controller(self):
        s = self.runner().run("a", stop_after="arabic_draft")
        self.assertEqual(s["status"], "retry_waiting")
        self.assertEqual(s["next_stage"], "insider_critique")
        self.fixture = Fixture()
        s = self.runner().run("b")
        self.assertEqual(self.fixture.executed, list(STAGES[4:]))
        self.assertEqual(s["status"], "fixture_completed")
    def test_same_day_idempotency(self):
        s = self.runner().run("a")
        self.assertEqual(self.runner().run("b"), s)
        self.assertEqual(len(self.fixture.executed), len(STAGES))
    def test_new_day_after_completed(self):
        self.runner().run("a")
        self.now += timedelta(days=1)
        self.assertEqual(self.runner().run("b")["date"], "2026-12-04")
    def test_duplicate_registry(self):
        self.fixture.already_published = lambda *_: True
        s = self.runner().run("a")
        self.assertEqual(s["status"], "duplicate")
        self.assertEqual(self.fixture.executed, [])
    def test_duplicate_rechecked_before_publish(self):
        self.fixture.already_published = lambda day, s: s["next_stage"] == "publish"
        s = self.runner().run("a")
        self.assertEqual(s["status"], "duplicate")
        self.assertNotIn("publish", self.fixture.executed)
    def test_no_eligible(self):
        execute = self.fixture.execute
        self.fixture.execute = lambda stage, s: {"mode":"fixture","no_eligible_case":True} if stage=="research" else execute(stage,s)
        self.assertEqual(self.runner().run("a")["status"], "no_eligible_case")
    def test_invalid_model_output(self):
        self.fixture.execute = lambda *_: {}
        s = self.runner().run("a")
        self.assertEqual(s["status"], "blocked")
        self.assertFalse(s["artifacts"])
    def test_missing_image(self):
        execute = self.fixture.execute
        def bad(stage, s):
            d = execute(stage,s)
            if stage == "candidate_build":
                d["files"].pop("assets/previews/story/case-synthetic-test-ar.jpg")
                d["bundle_sha"] = digest(d["files"])
            return d
        self.fixture.execute = bad
        self.assertEqual(self.runner().run("a")["status"], "blocked")
        self.assertNotIn("publish", self.fixture.executed)
    def test_gate_not_verified_blocks(self):
        execute = self.fixture.execute
        def bad(stage,s):
            d=execute(stage,s)
            if stage=="quality": d["gates"]["mobile_ar"]="NOT VERIFIED"
            return d
        self.fixture.execute = bad
        self.assertEqual(self.runner().run("a")["status"], "blocked")
        self.assertNotIn("publish", self.fixture.executed)
    def test_stale_quality_blocks(self):
        execute = self.fixture.execute
        def bad(stage,s):
            d=execute(stage,s)
            if stage=="quality": d["bundle_sha"]="0"*64
            return d
        self.fixture.execute = bad
        self.assertEqual(self.runner().run("a")["status"], "blocked")
    def test_retry_bounded(self):
        def fail(*_): raise Transient()
        self.fixture.execute=fail
        s=self.runner(max_attempts=2).run("a")
        self.assertEqual(s["attempts"]["preflight"],2)
        self.assertEqual(s["status"],"blocked")
    def test_budget_prevents_call(self):
        self.fixture.estimate=lambda _:1
        s=self.runner().run("a")
        self.assertEqual(s["status"],"blocked")
        self.assertEqual(s["calls"],0)
    def test_call_budget(self):
        s=self.runner(max_calls=2).run("a")
        self.assertEqual(s["calls"],2)
        self.assertEqual(s["status"],"blocked")
    def test_uncertain_publish_reconciled(self):
        execute=self.fixture.execute
        def uncertain(stage,s):
            d=execute(stage,s)
            if stage=="publish": raise Uncertain()
            return d
        self.fixture.execute=uncertain
        s=self.runner().run("a")
        self.assertEqual(s["status"],"reconciling")
        self.assertEqual(s["intent"]["stage"],"publish")
        self.fixture.execute=execute
        s=self.runner().run("b")
        self.assertEqual(s["status"],"fixture_completed")
        self.assertEqual(self.fixture.executed.count("publish"),1)
    def test_unknown_effect_not_replayed(self):
        execute=self.fixture.execute
        def unknown(stage,s):
            if stage=="publish": raise Uncertain()
            return execute(stage,s)
        self.fixture.execute=unknown
        self.runner().run("a")
        s=self.runner().run("b")
        self.assertEqual(s["status"],"reconciling")
        self.assertEqual(s["attempts"]["publish"],1)
    def test_deploy_wrong_sha(self):
        execute=self.fixture.execute
        def bad(stage,s):
            d=execute(stage,s)
            if stage=="deploy": d["release_sha"]="b"*40
            return d
        self.fixture.execute=bad
        s=self.runner().run("a")
        self.assertEqual(s["status"],"reconciling")
        self.assertNotIn("live_verify",self.fixture.executed)
    def test_lease_and_cas(self):
        self.runner().run("a",stop_after="preflight")
        s,head=self.store.read()
        s["lease"]={"owner":"other","expires":(self.now+timedelta(minutes=10)).isoformat()}
        self.store.save(s,head)
        with self.assertRaises(Conflict): self.runner().run("a")
        with self.assertRaises(Conflict): self.store.save(s,head)
    def test_crash_and_expired_lease(self):
        execute=self.fixture.execute
        def crash(stage,s):
            if stage=="analysis": raise SystemExit(99)
            return execute(stage,s)
        self.fixture.execute=crash
        with self.assertRaises(SystemExit): self.runner().run("a")
        s,_=self.store.read()
        self.assertEqual(s["next_stage"],"analysis")
        with self.assertRaises(Conflict): self.runner().run("b")
        self.now+=timedelta(minutes=111)
        self.fixture.execute=execute
        self.assertEqual(self.runner().run("b")["status"],"fixture_completed")
    def test_rollover_incomplete_not_backdated(self):
        self.runner().run("a",stop_after="research")
        self.now+=timedelta(days=1)
        self.assertEqual(self.runner().run("b")["status"],"rollover_required")
    def test_corrupt_artifact_detected(self):
        self.runner().run("a",stop_after="research")
        s,h=self.store.read()
        s["artifacts"]["research"]["data"]["slug"]="case-tampered"
        self.store.save(s,h)
        with self.assertRaises(Invalid): self.runner().run("b")
    def test_production_adapter_rejected(self):
        self.fixture.fixture_only=False
        with self.assertRaises(Invalid): self.runner()

if __name__ == "__main__":
    unittest.main()
