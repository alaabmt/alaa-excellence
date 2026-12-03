"""Phase 3: deterministic, fixture-only publishing controller.

No network, API, public-site or production-state adapter is implemented here.
Git checkpoints use a dedicated LOCAL bare repository, never the website repo.
"""
from __future__ import annotations

import copy
import hashlib
import json
import re
import subprocess
from datetime import datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

STAGES = (
    "preflight", "research", "analysis", "arabic_draft", "insider_critique",
    "english_draft", "parity", "candidate_build", "quality", "publish",
    "deploy", "live_verify", "close",
)
EFFECTS = {"publish", "deploy"}
TERMINAL = {"fixture_completed", "no_eligible_case", "duplicate"}
GATES = ("evidence", "arabic", "english", "parity", "mobile_ar", "mobile_en",
         "covers", "site_health", "dates", "metadata", "sitemap", "tts_policy")
DUBAI = ZoneInfo("Asia/Dubai")
ZERO = "0" * 40

class Conflict(RuntimeError): pass
class Invalid(RuntimeError): pass
class Transient(RuntimeError): pass
class Uncertain(RuntimeError): pass

def encoded(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"),
                      allow_nan=False).encode()

def digest(value):
    return hashlib.sha256(encoded(value)).hexdigest()

def require(condition, message):
    if not condition:
        raise Invalid(message)

def hex_value(value, length):
    return isinstance(value, str) and re.fullmatch("[0-9a-f]{" + str(length) + "}", value) is not None

def initial(day, mode="fixture"):
    return {"schema": 1, "mode": mode, "date": day, "revision": 0,
            "status": "ready", "next_stage": STAGES[0], "artifacts": {},
            "attempts": {}, "reserved_microusd": 0, "calls": 0,
            "lease": None, "intent": None, "reason": None, "followups": []}

class GitStore:
    """Atomic checkpoint + artifact transaction via Git compare-and-swap.

    Local bare fixture repo only. A remote, permission-scoped transport is a
    later integration; local CAS is not a claim of distributed remote locking.
    """
    ref = "refs/heads/fixture-state"

    def __init__(self, path):
        self.path = Path(path).resolve()
        if self.git("rev-parse", "--is-bare-repository").strip() != b"true":
            raise Invalid("checkpoint repository must be bare")

    def git(self, *args, data=None, check=True):
        proc = subprocess.run(["git", "--git-dir", str(self.path), *args],
                              input=data, capture_output=True, timeout=20)
        if check and proc.returncode:
            raise Conflict("git checkpoint operation failed: " + args[0])
        return proc.stdout if proc.returncode == 0 else b""

    def read(self):
        head = self.git("rev-parse", "--verify", self.ref, check=False).decode().strip()
        if not head:
            return None, ZERO
        return json.loads(self.git("show", head + ":checkpoint.json")), head

    def save(self, state, expected):
        payload = copy.deepcopy(state)
        payload["revision"] += 1
        raw = encoded(payload)
        require(len(raw) <= 8_000_000, "checkpoint size limit")
        blob = self.git("hash-object", "-w", "--stdin", data=raw).decode().strip()
        tree = self.git("mktree", data=("100644 blob " + blob + "\tcheckpoint.json\n").encode()).decode().strip()
        args = ["-c", "user.name=Fixture Controller", "-c",
                "user.email=fixture@invalid.example", "commit-tree", tree]
        if expected != ZERO:
            args += ["-p", expected]
        head = self.git(*args, data=b"fixture checkpoint\n").decode().strip()
        self.git("update-ref", self.ref, head, expected)
        return payload, head

class Controller:
    mode = "fixture"
    stages = STAGES
    terminal = TERMINAL
    completed_status = "fixture_completed"

    def __init__(self, store, adapter, *, clock=None, max_attempts=3,
                 max_calls=30, budget_microusd=0, max_minutes=90):
        require(self.mode == "fixture" and getattr(adapter, "fixture_only", False) is True or
                self.mode == "draft" and getattr(adapter, "draft_only", False) is True,
                "adapter mode not permitted")
        require(1 <= max_attempts <= 5 and 1 <= max_calls <= 100, "invalid retry limits")
        require(type(budget_microusd) is int and budget_microusd >= 0, "invalid budget")
        require(1 <= max_minutes < 110, "runtime must be shorter than lease")
        self.store, self.adapter = store, adapter
        self.clock = clock or (lambda: datetime.now(timezone.utc))
        self.max_attempts, self.max_calls = max_attempts, max_calls
        self.budget, self.max_minutes = budget_microusd, max_minutes

    def _now(self):
        now = self.clock()
        require(now.tzinfo is not None, "clock must be timezone-aware")
        return now

    def _save(self, state, head, owner):
        latest, latest_head = self.store.read()
        if latest_head != head or not latest or latest.get("lease", {}).get("owner") != owner:
            raise Conflict("lease or revision changed")
        if datetime.fromisoformat(latest["lease"]["expires"]) <= self._now():
            raise Conflict("lease expired")
        return self.store.save(state, head)

    def _finish(self, state, head, owner, status, reason=None):
        state.update(status=status, reason=reason, lease=None)
        return self._save(state, head, owner)[0]

    def _verify_history(self, state):
        require(state.get("mode") == self.mode and state.get("schema") == 1, "state schema mismatch")
        nxt = state["next_stage"]
        require(nxt in self.stages or nxt is None, "unknown checkpoint stage")
        prior = self.stages if nxt is None else self.stages[:self.stages.index(nxt)]
        require(set(state["artifacts"]) == set(prior), "checkpoint stage gap")
        for stage in prior:
            item = state["artifacts"][stage]
            require(item["sha256"] == digest(item["data"]), "artifact hash mismatch")
        intent = state["intent"]
        require(intent is None or (nxt in EFFECTS and intent["stage"] == nxt
                                   and intent["key"] == state["date"] + ":" + nxt),
                "invalid side-effect intent")

    def _record(self, state, stage, data):
        self._validate(state, stage, data)
        state["artifacts"][stage] = {"data": data, "sha256": digest(data)}
        n = self.stages.index(stage) + 1
        state["next_stage"] = self.stages[n] if n < len(self.stages) else None
        state["intent"] = None
        state["status"] = "running"
        state["reason"] = None

    def _validate(self, s, stage, d):
        require(isinstance(d, dict) and d.get("mode") == "fixture", "missing fixture output")
        get = lambda name: s["artifacts"][name]["data"]
        if stage == "preflight":
            require(d.get("eligible") is True, "preflight not passed")
        elif stage == "research":
            require(isinstance(d.get("slug"), str) and re.fullmatch(r"case-[a-z0-9]+(?:-[a-z0-9]+)*", d["slug"]), "invalid slug")
            claims = d.get("claims")
            require(isinstance(claims, list) and bool(claims) and all(
                isinstance(c, dict) and all(isinstance(c.get(k), str) and c[k].strip()
                for k in ("claim", "source", "limitation")) and c["source"].startswith("https://")
                for c in claims), "missing claim provenance")
        elif stage in {"analysis", "arabic_draft", "english_draft", "insider_critique", "close"}:
            require(isinstance(d.get("text"), str) and bool(d["text"].strip()), "empty stage artifact")
        elif stage == "parity":
            require(d.get("result") == "PASS", "parity gate failed")
        elif stage == "candidate_build":
            slug = get("research")["slug"]
            expected = {slug + ".html", "en/" + slug + ".html", "articles.html", "en/articles.html",
                        "data/article-publication-dates.json", "data/article-covers.json", "sitemap.xml",
                        "assets/previews/story/" + slug + "-ar.jpg",
                        "assets/previews/story/" + slug + "-en.jpg"}
            files = d.get("files")
            require(isinstance(files, dict) and set(files) == expected and
                    all(hex_value(v, 64) for v in files.values()), "incomplete candidate bundle")
            require(d.get("bundle_sha") == digest(files), "candidate bundle digest mismatch")
        elif stage == "quality":
            require(d.get("bundle_sha") == get("candidate_build")["bundle_sha"], "stale quality report")
            require(d.get("gates") == dict.fromkeys(GATES, "PASS"), "mandatory quality gate not passed")
        elif stage == "publish":
            require(d.get("bundle_sha") == get("candidate_build")["bundle_sha"] and
                    hex_value(d.get("release_sha"), 40), "publication receipt invalid")
        elif stage == "deploy":
            require(d.get("release_sha") == get("publish")["release_sha"] and
                    d.get("result") == "success", "deployment not verified for release")
        elif stage == "live_verify":
            require(d.get("release_sha") == get("publish")["release_sha"] and
                    d.get("http_ar") == 200 and d.get("http_en") == 200 and
                    d.get("images") == "PASS" and d.get("indexes") == "PASS",
                    "fixture live verification failed")

    def run(self, owner, *, stop_after=None):
        require(isinstance(owner, str) and bool(owner.strip()), "missing lease owner")
        start = self._now()
        day = start.astimezone(DUBAI).date().isoformat()
        state, head = self.store.read()
        if state and state["lease"] and datetime.fromisoformat(state["lease"]["expires"]) > start:
            raise Conflict("active lease")
        if state:
            self._verify_history(state)
        if state is None or (state["date"] != day and state["status"] in self.terminal):
            state = initial(day, self.mode)
        elif state["status"] in self.terminal:
            return state
        elif state["status"] == "blocked":
            return state
        elif state["date"] != day:
            # Preserve prior intent/artifacts; no automatic backdated release.
            state.update(status="reconciling" if state["intent"] else "rollover_required",
                         reason="prior cycle date differs; explicit date reconciliation required", lease=None)
            return self.store.save(state, head)[0]
        state["lease"] = {"owner": owner, "expires": (start + timedelta(minutes=110)).isoformat()}
        state["status"] = "running"
        state, head = self.store.save(state, head)
        while state["next_stage"] is not None:
            stage = state["next_stage"]
            if self._now() - start >= timedelta(minutes=self.max_minutes):
                return self._finish(state, head, owner, "reconciling" if state["intent"] else "retry_waiting", "runtime budget exhausted")
            if state["intent"]:
                # Never replay an uncertain side effect before reconciliation.
                try:
                    outcome, receipt = self.adapter.reconcile(stage, state["intent"]["key"], copy.deepcopy(state))
                    if outcome == "confirmed":
                        self._record(state, stage, receipt)
                        state, head = self._save(state, head, owner)
                        continue
                    if outcome != "absent":
                        return self._finish(state, head, owner, "reconciling", "effect outcome unknown")
                    state["intent"] = None
                    state, head = self._save(state, head, owner)
                except (Invalid, Transient, Uncertain):
                    return self._finish(state, head, owner, "reconciling", "reconciliation unavailable")
            if stage in {"preflight", "publish"}:
                if self.adapter.already_published(day, copy.deepcopy(state)):
                    return self._finish(state, head, owner, "duplicate", "date or topic already published")
            if state["attempts"].get(stage, 0) >= self.max_attempts:
                return self._finish(state, head, owner, "blocked", "stage retry limit")
            estimate = self.adapter.estimate(stage)
            if type(estimate) is not int or estimate < 0:
                return self._finish(state, head, owner, "blocked", "invalid cost estimate")
            if state["calls"] >= self.max_calls or state["reserved_microusd"] + estimate > self.budget:
                return self._finish(state, head, owner, "blocked", "call or cost budget exhausted")
            state["attempts"][stage] = state["attempts"].get(stage, 0) + 1
            state["calls"] += 1
            state["reserved_microusd"] += estimate
            if stage in EFFECTS:
                state["intent"] = {"stage": stage, "key": day + ":" + stage}
            state, head = self._save(state, head, owner)
            try:
                result = self.adapter.execute(stage, copy.deepcopy(state))
                if stage == "research" and result == {"mode": self.mode, "no_eligible_case": True}:
                    return self._finish(state, head, owner, "no_eligible_case", "no case meets evidence threshold")
                self._record(state, stage, result)
            except (Invalid, Transient, Uncertain) as exc:
                if stage in EFFECTS or isinstance(exc, Uncertain):
                    return self._finish(state, head, owner, "reconciling" if stage in EFFECTS else "blocked", "effect uncertain or invalid")
                if isinstance(exc, Invalid):
                    return self._finish(state, head, owner, "blocked", str(exc))
                continue
            state, head = self._save(state, head, owner)
            if stage == stop_after and state["next_stage"] is not None:
                return self._finish(state, head, owner, "retry_waiting", "fixture interruption")
        return self._finish(state, head, owner, self.completed_status)
