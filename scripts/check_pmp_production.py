"""Read-only PMP production evidence. Never persist RPC response bodies or keys."""
import argparse
import base64
import datetime as dt
import hashlib
import json
import os
import re
from html.parser import HTMLParser
from pathlib import Path
import time
import urllib.error
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "editorial-qa/pmp-shared-ui"
SITE = "https://tamayuz10x.com"
API = "https://dqrsjhcfmpjhcxvtxosy.supabase.co"
FILES = ("pmp-profile.html", "assets/js/pmp-profile.js", "pmp-free.html", "pmp-guest.html", "pmp-registered.html", "assets/js/pmp-mock.js", "assets/css/pmp-mock.css", "assets/css/cphq.css", "assets/js/assessment-auth-client.js", "assets/js/auth-config.js", "assets/js/unified-navigation.js", "pmp-draft-review.html", "assets/js/pmp-draft-review.js", "assets/css/pmp-draft-review-v4.css", "pmp-mock3-draft-review.html", "assets/js/pmp-mock3-draft-review.js", "assets/js/pmp-concept-evm.js", "assets/css/pmp-concept-evm.css", "assets/js/pmp-concept-monte-carlo.js", "assets/js/pmp-evm-interactive.js", "assets/css/pmp-evm-interactive.css", "article-pmp-monte-carlo.html", "en/article-pmp-monte-carlo.html", "assets/css/pmp-article-risk.css", "assets/js/pmp-article-risk-lab.js", "assets/js/pmp-cpm-interactive.js", "assets/css/pmp-cpm-interactive.css", "assets/js/pmp-pert-interactive.js", "assets/css/pmp-pert-interactive.css", "assets/js/pmp-emv-interactive.js", "assets/css/pmp-emv-interactive.css", "assets/js/pmp-sensitivity-interactive.js", "assets/css/pmp-sensitivity-interactive.css", "assets/js/pmp-contract-interactive.js", "assets/css/pmp-contract-interactive.css", "assets/js/pmp-stakeholder-interactive.js", "assets/css/pmp-stakeholder-interactive.css", "assets/js/pmp-agile-interactive.js", "assets/css/pmp-agile-interactive.css", "assets/js/pmp-rca-interactive.js", "assets/css/pmp-rca-interactive.css", "pmp-mindset.html", "en/pmp-mindset.html", "pmp-mindset-01.html", "en/pmp-mindset-01.html", "pmp-mindset-02.html", "en/pmp-mindset-02.html", "assets/css/pmp-mindset.css", "assets/js/pmp-mindset-lab.js")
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
    exams = catalog.get("exams")
    require(isinstance(exams, list) and len(exams) == 5, "library_shape")
    for i, exam in enumerate(exams, 1):
        require(isinstance(exam, dict) and set(exam) == {"number", "target", "minutes", "available", "preview", "launch_supported"}, "library_metadata_only")
        require(exam["number"] == i and exam["target"] == 180 and exam["minutes"] == 240, "library_contract")
        require(type(exam["available"]) is int and 0 <= exam["available"] <= 180 and type(exam["preview"]) is int and 0 <= exam["preview"] <= min(5, exam["available"]), "library_count")
        require(exam["launch_supported"] is (i == 1), "library_launch_gate")
    require(exams[0]["available"] == count and exams[0]["preview"] == catalog["preview"], "library_legacy_parity")
    return count

def read_json(status, data, label):
    require(status == 200, label + "_http_" + str(status))
    try:
        return json.loads(data)
    except (ValueError, UnicodeError):
        raise ValueError(label + "_invalid_json") from None


class BeaconTag(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.tags = []
    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, attrs))

def is_cloudflare_beacon(tag):
    # Only the documented Cloudflare analytics script, not arbitrary scripts,
    # attributes, inline JavaScript, or modified application markup.
    parser = BeaconTag()
    try:
        parser.feed(tag.decode("utf-8"))
        if len(parser.tags) != 1 or parser.tags[0][0] != "script":
            return False
        attrs = parser.tags[0][1]
        values = dict(attrs)
        if len(attrs) != len(values) or set(values) - {
                "src", "data-cf-beacon", "defer", "async", "type",
                "integrity", "crossorigin"}:
            return False
        if not re.fullmatch(r"https://static\.cloudflareinsights\.com/beacon\.min\.js(?:/v[a-zA-Z0-9_-]+)?",
                            values.get("src") or ""):
            return False
        if values.get("type") not in (None, "module", "text/javascript"):
            return False
        if values.get("crossorigin") not in (None, "", "anonymous"):
            return False
        for name in ("defer", "async"):
            if name in values and values[name] not in (None, "", name):
                return False
        if "integrity" in values and not re.fullmatch(r"sha(?:256|384|512)-[A-Za-z0-9+/=]+",
                                                        values["integrity"] or ""):
            return False
        data = json.loads(values.get("data-cf-beacon") or "")
        return isinstance(data, dict) and isinstance(data.get("token"), str) and bool(
            re.fullmatch(r"[A-Za-z0-9_-]{16,128}", data["token"]))
    except (ValueError, TypeError, UnicodeError):
        return False

def compare_file(path, live, expected_digest):
    digest = hashlib.sha256(live).hexdigest()
    result = {"expected_sha256": expected_digest, "live_sha256": digest,
              "match": digest == expected_digest, "comparison": "exact"}
    if result["match"] or not path.endswith(".html"):
        return result
    result["comparison"] = "unexplained_html_difference"
    source = (ROOT / path).read_bytes()
    # A match is allowed ONLY if deleting one recognized analytics insertion
    # (and at most its adjacent line break) recovers every original byte.
    matches = [m for m in re.finditer(rb"<script\b[^>]*>\s*</script\s*>", live, re.I)
               if is_cloudflare_beacon(m.group())]
    result["recognized_beacons"] = len(matches)
    result["source_bytes"] = len(source)
    result["live_bytes"] = len(live)
    if len(matches) != 1:
        return result
    m = matches[0]
    for left in (b"", b"\n", b"\r\n"):
        for right in (b"", b"\n", b"\r\n"):
            before, after = live[:m.start()], live[m.end():]
            if not before.endswith(left) or not after.startswith(right):
                continue
            recovered = (before[:-len(left)] if left else before) + after[len(right):]
            if recovered == source and hashlib.sha256(recovered).hexdigest() == expected_digest:
                result.update(match=True, comparison="exact_after_single_cloudflare_analytics_insertion",
                              recovered_sha256=expected_digest)
                return result
    return result

def verify_live_mindset(report):
    """Exercise only public learning pages in a real Chromium, without sign-in or RPCs."""
    from playwright.sync_api import sync_playwright
    from urllib.parse import urlsplit

    slugs = sorted(p for p in FILES if re.fullmatch(r"pmp-mindset-\d{2}\.html", p))
    require(bool(slugs), "mindset_topic_list_empty")
    records = []
    report["mindset_browser"] = {"status": "FAIL", "scope": "Public static learning pages only", "records": records}
    allowed_host = urlsplit(SITE).netloc

    def public_only(route):
        parsed = urlsplit(route.request.url)
        if (route.request.method in ("GET", "HEAD") and parsed.scheme == "https"
                and parsed.netloc == allowed_host
                and (parsed.path.startswith("/assets/") or
                     re.fullmatch(r"/(?:en/)?pmp-mindset(?:-\d{2})?\.html", parsed.path))):
            route.continue_()
        else:
            route.abort()

    def layout_ok(page):
        return page.evaluate("document.documentElement.scrollWidth <= innerWidth + 2")

    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True)
        try:
            context = browser.new_context(service_workers="block")
            context.route("**/*", public_only)
            page = context.new_page()
            for lang in ("ar", "en"):
                prefix = "/en/" if lang == "en" else "/"
                direction = "ltr" if lang == "en" else "rtl"
                hub = SITE + prefix + "pmp-mindset.html"
                for slug in slugs:
                    # All existing topics at phone width; newest article at four widths.
                    widths = (320, 390, 768, 1280) if slug == slugs[-1] else (390,)
                    for width in widths:
                        page.set_viewport_size({"width": width, "height": 844})
                        res = page.goto(hub, wait_until="domcontentloaded")
                        require(res is not None and res.status == 200, "mindset_hub_http")
                        require(page.locator("html").get_attribute("lang") == lang, "mindset_hub_lang")
                        require(page.locator("html").get_attribute("dir") == direction, "mindset_hub_dir")
                        require(layout_ok(page), "mindset_hub_overflow")
                        require(page.locator(".mindset-topics li").count() == 23, "mindset_hub_topics")
                        require(page.locator(".mindset-topics li a").count() == len(slugs), "mindset_hub_links")
                        require(page.locator(".mindset-topics li small").count() == 23-len(slugs), "mindset_hub_planned")
                        link = page.locator(f'.mindset-topics a[href="{prefix}{slug}"]')
                        require(link.count() == 1, "mindset_hub_article_link")
                        title = link.inner_text().strip()
                        if width == 390 and slug == slugs[-1]:
                            page.screenshot(path=str(OUT / f"live-mindset-hub-{lang}-390.png"), full_page=True)
                        link.click()
                        page.locator(".tenx-author-audio").wait_for()
                        require(page.url == SITE + prefix + slug, "mindset_article_route")
                        require(page.locator("html").get_attribute("lang") == lang, "mindset_article_lang")
                        require(page.locator("html").get_attribute("dir") == direction, "mindset_article_dir")
                        require(page.locator("main h1").inner_text().strip() == title, "mindset_article_title")
                        require(page.locator("link[rel=canonical]").get_attribute("href") == page.url, "mindset_article_canonical")
                        require(page.locator("#mindset-inspiration a").get_attribute("href") == "https://certifywithease.com/", "mindset_attribution")
                        require(page.locator(".article-lead + .tenx-author-audio").count() == 1, "mindset_audio_order")
                        require(page.locator(".tenx-share-box").count() == 1, "mindset_share")
                        require(layout_ok(page), "mindset_article_overflow")
                        require(page.locator(".mindset-option").evaluate_all("""labels => labels.length > 0 && labels.every(label => {
                            const input = label.querySelector('input[type=radio]'), text = label.querySelector('span');
                            if (!input || !text) return false;
                            const a = label.getBoundingClientRect(), b = input.getBoundingClientRect(), c = text.getBoundingClientRect();
                            return b.width >= 12 && b.width <= 28 && b.height <= 28 &&
                                   c.width >= a.width * .60 && c.left >= a.left - 1 && c.right <= a.right + 1 &&
                                   a.height < 300;
                        })"""), "mindset_option_layout")
                        forms = page.locator(".mindset-case")
                        require(forms.count() > 0, "mindset_lab_missing")
                        choices = 0
                        resets = 0
                        for i in range(forms.count()):
                            form = forms.nth(i)
                            options = form.locator('input[name="choice"]')
                            require(options.count() >= 2, "mindset_lab_options")
                            for j in range(options.count()):
                                option = options.nth(j)
                                option.check()
                                form.locator('button[type="submit"]').click()
                                feedback = form.locator(".mindset-feedback")
                                require(feedback.is_visible(), "mindset_feedback_hidden")
                                require(feedback.text_content() == form.locator("[data-feedback]").nth(j).text_content(), "mindset_feedback_text")
                                choices += 1
                                form.locator('button[type="reset"]').click()
                                require(not feedback.is_visible() and form.locator("input:checked").count() == 0, "mindset_lab_reset")
                                resets += 1
                        require(layout_ok(page), "mindset_feedback_overflow")
                        if width == 390:
                            page.screenshot(path=str(OUT / f"live-{slug[:-5]}-{lang}-390.png"), full_page=True)
                        other = "/" if lang == "en" else "/en/"
                        require(page.locator("main .mindset-nav a[hreflang]").get_attribute("href") == other + slug, "mindset_language_link")
                        page.locator("main .mindset-nav a").first.click()
                        require(page.url == hub, "mindset_back_link")
                        records.append({"topic": slug, "lang": lang, "width": width, "choices": choices, "resets": resets, "layout": "PASS"})
            context.close()
        finally:
            browser.close()
    report["mindset_browser"]["status"] = "PASS"


def production(report, expected, fingerprints_only=False):
    # Retry only the read-only deployed-file comparisons to allow Pages/cache propagation.
    for attempt in range(4):
        files = {}
        for path in FILES:
            try:
                status, body = request(SITE + "/" + path + "?pmpqa=" + report["commit"])
                files[path] = ({"http": status, **compare_file(path, body, expected[path])}
                               if status == 200 else {"http": status, "expected_sha256": expected[path], "match": False})
            except (OSError, ValueError) as exc:
                files[path] = {"expected_sha256": expected[path], "match": False,
                               "error_type": type(exc).__name__}
        report["files"] = files
        if all(v["match"] for v in files.values()):
            break
        if attempt < 3:
            time.sleep(20)
    require(all(v["match"] for v in report["files"].values()), "deployed_fingerprint_mismatch")
    if fingerprints_only:
        report["status"] = "FINGERPRINTS_PASS"
        return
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
        ("pmp_mock2_draft_review_v2", {"p_position": 57, "p_choice": None}),
        ("pmp_mock_profile", {"p_mode": "practice", "p_offset": 0, "p_attempt": None}),
        ("pmp_mock_session", {"p_action": "get", "p_mode": "practice", "p_attempt": None,
                              "p_position": 1, "p_choice": None, "p_flag": False}),
    ):
        status, _ = rpc(name, args)
        require(status in (401, 403), name + "_expected_denial_http_" + str(status))
        checks[name + "_anonymous_denied"] = {"status": "PASS", "http": status}
    verify_live_mindset(report)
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
    fixture = {"target": 180, "minutes": 240, "preview": 5, "available": 78,
               "exams": [{"number": i, "target": 180, "minutes": 240,
                          "available": 78 if i == 1 else 0, "preview": 5 if i == 1 else 0,
                          "launch_supported": i == 1} for i in range(1, 6)]}
    assert verify_catalog(fixture) == 78
    for bad in ({**fixture, "exams": fixture["exams"][:1]},
                {**fixture, "exams": [fixture["exams"][0], {**fixture["exams"][1], "launch_supported": True}, *fixture["exams"][2:]]}):
        try:
            verify_catalog(bad)
        except ValueError:
            pass
        else:
            raise AssertionError("invalid library metadata accepted")
    assert public_key("sb_publishable_synthetic") == "sb_publishable_synthetic"
    try:
        public_key("sb_secret_synthetic")
    except ValueError:
        pass
    else:
        raise AssertionError("secret accepted")
    beacon = b'<script defer src="https://static.cloudflareinsights.com/beacon.min.js/v123" data-cf-beacon=\'{"token":"synthetic-token-0123456789"}\' crossorigin="anonymous"></script>'
    assert is_cloudflare_beacon(beacon)
    assert not is_cloudflare_beacon(beacon.replace(b" crossorigin=", b" onload='bad()' crossorigin="))
    assert not is_cloudflare_beacon(beacon.replace(b"static.cloudflareinsights.com", b"example.invalid"))
    path = "pmp-free.html"
    source = (ROOT / path).read_bytes()
    expected = hashlib.sha256(source).hexdigest()
    injected = source.replace(b"</body>", beacon + b"</body>", 1)
    assert compare_file(path, injected, expected)["match"]
    assert not compare_file(path, injected.replace(b"<title>", b"<title>changed ", 1), expected)["match"]
    assert not compare_file(path, injected.replace(beacon, beacon + beacon), expected)["match"]
    assert not compare_file(path, injected.replace(beacon, beacon.replace(b" crossorigin=", b" onload='bad()' crossorigin=")), expected)["match"]
    print("PMP production verification self-test PASS")

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--self-test", action="store_true")
    parser.add_argument("--fingerprints-only", action="store_true")
    args = parser.parse_args()
    if args.self_test:
        self_test()
        return
    report = {"status": "FAIL", "fingerprints_only": args.fingerprints_only, "commit": os.environ.get("GITHUB_SHA", ""),
              "checked_at_utc": dt.datetime.now(dt.timezone.utc).isoformat(),
              "site": SITE, "scope": "Live deployed bytes, public catalog, five unrevealed bilingual previews, anonymous denial of protected RPCs. Public mindset browser controls and layout. No authenticated attempt or reveal tested.",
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
        production(report, expected, args.fingerprints_only)
    except ValueError as exc:
        # Only internal fixed check labels; never print external response data.
        report["error"] = str(exc) if type(exc) is ValueError and str(exc).replace("_", "").isalnum() and len(str(exc)) < 120 else type(exc).__name__
    except Exception as exc:
        report["error"] = type(exc).__name__
    finally:
        report["finished_at_utc"] = dt.datetime.now(dt.timezone.utc).isoformat()
        (OUT / "production-result.json").write_text(json.dumps(report, indent=2) + "\n")
        print("PMP production verification", json.dumps(report, separators=(",", ":")))
    if report["status"] != ("FINGERPRINTS_PASS" if args.fingerprints_only else "PASS"):
        raise SystemExit(1)

if __name__ == "__main__":
    main()
