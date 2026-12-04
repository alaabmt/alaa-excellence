"""Read-only PMP production evidence. Never persist RPC response bodies or keys."""
import argparse
import base64
import datetime as dt
import hashlib
import json
import os
from pathlib import Path
import time
import urllib.error
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "editorial-qa/pmp-shared-ui"
SITE = "https://tamayuz10x.com"
API = "https://dqrsjhcfmpjhcxvtxosy.supabase.co"
FILES = ("pmp-profile.html", "assets/js/pmp-profile.js", "pmp-free.html",
         "pmp-guest.html", "pmp-registered.html", "assets/js/pmp-mock.js",
         "assets/css/pmp-mock.css", "assets/css/cphq.css",
         "assets/js/assessment-auth-client.js", "assets/js/auth-config.js",
         "assets/js/unified-navigation.js")
FORBIDDEN = {"correct_index", "correct", "rationales", "lesson", "feedback",
             "audit", "classification", "source_note", "answer", "explanation",
             "mindset", "dashboard", "score"}

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None

OPENER = urllib.request.build_opener(NoRedirect())

def require(ok, label):
    if not ok:
        raise ValueError(label)

def request(url, payload=None, key=None):
    headers = {"Accept-Encoding": "identity", "Cache-Control": "no-cache",
               "User-Agent": "Tamayuz10X-PMP-ReadOnly-QA/1"}
    if key is not None:
        headers.update({"apikey": key, "Content-Type": "application/json"})
        if not key.startswith("sb_publishable_"):
            headers["Authorization"] = "Bearer " + key
    data = None if payload is None else json.dumps(payload).encode()
    req = urllib.request.Request(url, data=data, headers=headers)
    try:
        with OPENER.open(req, timeout=15) as response:
            body = response.read(4 * 1024 * 1024 + 1)
            require(len(body) <= 4 * 1024 * 1024, "response_size")
            return response.status, body
    except urllib.error.HTTPError as exc:
        return exc.code, b""

def public_key(value):
    require(isinstance(value, str), "missing_public_key")
    if value.startswith("sb_publishable_"):
        return value
    try:
        piece = value.split(".")[1]
        claims = json.loads(base64.urlsafe_b64decode(piece + "=" * (-len(piece) % 4)))
    except (ValueError, IndexError, TypeError):
        raise ValueError("invalid_public_key") from None
    require(claims.get("role") == "anon", "not_anon_key")
    return value

def concealed(item):
    if isinstance(item, dict):
        return not (FORBIDDEN & item.keys()) and all(concealed(v) for v in item.values())
    if isinstance(item, list):
        return all(concealed(v) for v in item)
    return True

def verify_preview(item):
    require(isinstance(item, dict) and concealed(item), "preview_concealment")
    for lang in (item, item.get("ar")):
        require(isinstance(lang, dict), "preview_language")
        require(isinstance(lang.get("question"), str) and bool(lang["question"].strip()), "preview_question")
        options = lang.get("options")
        require(isinstance(options, list) and len(options) == 4 and
                all(isinstance(x, str) and x.strip() for x in options), "preview_options")

def verify_catalog(catalog):
    require(isinstance(catalog, dict), "catalog_shape")
    require(catalog.get("target") == 180 and catalog.get("minutes") == 240 and
            catalog.get("preview") == 5, "catalog_contract")
    count = catalog.get("available")
    require(type(count) is int and 5 <= count <= 180, "catalog_count")
    return count

def read_json(status, data, label):
    require(status == 200, label + "_http_" + str(status))
    try:
        return json.loads(data)
    except (ValueError, UnicodeError):
        raise ValueError(label + "_invalid_json") from None

def production(report, expected):
    # Retry only the read-only deployed-file comparisons to allow Pages/cache propagation.
    for attempt in range(4):
        files = {}
        for path in FILES:
            try:
                status, body = request(SITE + "/" + path + "?pmpqa=" + report["commit"])
                digest = hashlib.sha256(body).hexdigest() if status == 200 else None
                files[path] = {"http": status, "expected_sha256": expected[path],
                               "live_sha256": digest, "match": digest == expected[path]}
            except (OSError, ValueError) as exc:
                files[path] = {"expected_sha256": expected[path], "match": False,
                               "error_type": type(exc).__name__}
        report["files"] = files
        if all(v["match"] for v in files.values()):
            break
        if attempt < 3:
            time.sleep(20)
    require(all(v["match"] for v in report["files"].values()), "deployed_fingerprint_mismatch")
    status, body = request(API + "/functions/v1/public-auth-config")
    cfg = read_json(status, body, "public_config")
    require(cfg.get("supabaseUrl", "").rstrip("/") == API, "unexpected_api_origin")
    key = public_key(cfg.get("supabaseAnonKey"))
    def rpc(name, args):
        return request(API + "/rest/v1/rpc/" + name, args, key)
    checks = report["rpc"]
    count = verify_catalog(read_json(*rpc("pmp_mock_catalog", {}), "catalog"))
    checks["catalog"] = {"status": "PASS", "available": count}
    for position in range(1, 6):
        item = read_json(*rpc("pmp_mock_preview", {"p_position": position, "p_choice": None}), "preview")
        verify_preview(item)
    checks["preview_1_to_5_concealed_bilingual"] = "PASS"
    # No user identity or attempts. Only read-only action, no start/answer/finish.
    for name, args in (
        ("pmp_mock_profile", {"p_mode": "practice", "p_offset": 0, "p_attempt": None}),
        ("pmp_mock_session", {"p_action": "get", "p_mode": "practice", "p_attempt": None,
                              "p_position": 1, "p_choice": None, "p_flag": False}),
    ):
        status, _ = rpc(name, args)
        require(status in (401, 403), name + "_expected_denial_http_" + str(status))
        checks[name + "_anonymous_denied"] = {"status": "PASS", "http": status}
    report["status"] = "PASS"

def self_test():
    sample = {"question": "synthetic", "options": ["a", "b", "c", "d"]}
    verify_preview({**sample, "ar": sample.copy()})
    for bad in ({**sample, "ar": {**sample, "correct_index": 1}},
                {**sample, "ar": {"question": "synthetic", "options": ["a"]}}):
        try:
            verify_preview(bad)
        except ValueError:
            pass
        else:
            raise AssertionError("bad preview accepted")
    assert verify_catalog({"target": 180, "minutes": 240, "preview": 5, "available": 78}) == 78
    assert public_key("sb_publishable_synthetic") == "sb_publishable_synthetic"
    try:
        public_key("sb_secret_synthetic")
    except ValueError:
        pass
    else:
        raise AssertionError("secret accepted")
    print("PMP production verification self-test PASS")

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--self-test", action="store_true")
    if parser.parse_args().self_test:
        self_test()
        return
    report = {"status": "FAIL", "commit": os.environ.get("GITHUB_SHA", ""),
              "checked_at_utc": dt.datetime.now(dt.timezone.utc).isoformat(),
              "site": SITE, "scope": "Live deployed bytes, public catalog, five unrevealed bilingual previews, anonymous denial of protected RPCs. No authenticated attempt or reveal tested.",
              "rpc": {}, "files": {}}
    OUT.mkdir(parents=True, exist_ok=True)
    try:
        baseline = json.loads((OUT / "result.json").read_text())
        require(baseline.get("status") == "PASS", "baseline_not_passed")
        expected = baseline["sha256"]
        require(set(expected) == set(FILES), "baseline_file_set")
        require(all(hashlib.sha256((ROOT / f).read_bytes()).hexdigest() == expected[f]
                    for f in FILES), "checkout_fingerprint_mismatch")
        require(len(report["commit"]) == 40 and all(c in "0123456789abcdef" for c in report["commit"]),
                "missing_commit")
        production(report, expected)
    except ValueError as exc:
        # Only internal fixed check labels; never print external response data.
        report["error"] = str(exc) if type(exc) is ValueError and str(exc).replace("_", "").isalnum() and len(str(exc)) < 120 else type(exc).__name__
    except Exception as exc:
        report["error"] = type(exc).__name__
    finally:
        report["finished_at_utc"] = dt.datetime.now(dt.timezone.utc).isoformat()
        (OUT / "production-result.json").write_text(json.dumps(report, indent=2) + "\n")
        print("PMP production verification", json.dumps(report, separators=(",", ":")))
    if report["status"] != "PASS":
        raise SystemExit(1)

if __name__ == "__main__":
    main()
