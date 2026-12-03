"""Offline deterministic stage fixtures and CLI. Not production adapters."""
from __future__ import annotations
import argparse
import json
import subprocess
import tempfile
from pathlib import Path
from .controller import Controller, GitStore, GATES, digest

class Fixture:
    fixture_only = True
    def __init__(self):
        self.executed = []
        self.receipts = {}
    def estimate(self, stage):
        return 0
    def already_published(self, day, state):
        return False
    def reconcile(self, stage, key, state):
        return ("confirmed", self.receipts[key]) if key in self.receipts else ("unknown", None)
    def execute(self, stage, state):
        self.executed.append(stage)
        prior = lambda k: state["artifacts"][k]["data"]
        data = {"mode": "fixture"}
        slug = "case-synthetic-test"
        if stage == "preflight":
            data["eligible"] = True
        elif stage == "research":
            data.update(slug=slug, claims=[{"claim": "Synthetic claim", "source": "https://example.invalid/source", "limitation": "Fixture only"}])
        elif stage == "parity":
            data["result"] = "PASS"
        elif stage == "candidate_build":
            paths = [slug+".html", "en/"+slug+".html", "articles.html", "en/articles.html",
                     "data/article-publication-dates.json", "data/article-covers.json", "sitemap.xml",
                     "assets/previews/story/"+slug+"-ar.jpg", "assets/previews/story/"+slug+"-en.jpg"]
            data["files"] = {p: digest(p) for p in paths}
            data["bundle_sha"] = digest(data["files"])
        elif stage == "quality":
            data.update(bundle_sha=prior("candidate_build")["bundle_sha"], gates=dict.fromkeys(GATES, "PASS"))
        elif stage == "publish":
            data.update(bundle_sha=prior("candidate_build")["bundle_sha"], release_sha="a"*40)
        elif stage == "deploy":
            data.update(release_sha=prior("publish")["release_sha"], result="success")
        elif stage == "live_verify":
            data.update(release_sha=prior("publish")["release_sha"], http_ar=200, http_en=200, images="PASS", indexes="PASS")
        else:
            data["text"] = "Synthetic " + stage
        if stage in {"publish", "deploy"}:
            self.receipts[state["intent"]["key"]] = data
        return data

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--demo", action="store_true", required=True)
    parser.parse_args()
    with tempfile.TemporaryDirectory(prefix="tenx-fixture-") as directory:
        repo = Path(directory) / "state.git"
        subprocess.run(["git", "init", "--bare", "-q", str(repo)], check=True)
        state = Controller(GitStore(repo), Fixture()).run("demo")
        print(json.dumps({"mode": state["mode"], "status": state["status"],
                          "stages": list(state["artifacts"]), "calls": state["calls"],
                          "reserved_microusd": state["reserved_microusd"]}, indent=2))
        return 0 if state["status"] == "fixture_completed" else 1

if __name__ == "__main__":
    raise SystemExit(main())
