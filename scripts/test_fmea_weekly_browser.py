"""Scoped bilingual browser QA. Feedback endpoint is intercepted, not sent to production."""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from urllib.parse import parse_qs
from playwright.sync_api import sync_playwright

SLUGS = ["fmea-afmea-fta", "ai-human-hybrid-fmea", "mcdm-fmea-risk-prioritization"]
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory="."))
Thread(target=server.serve_forever, daemon=True).start()
base = "http://127.0.0.1:" + str(server.server_port)
try:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for lang in ("ar", "en"):
            for width in (390, 1280):
                for slug in SLUGS:
                    page = browser.new_page(viewport={"width":width,"height":850})
                    payloads = []
                    def route(r):
                        if r.request.url.startswith(base):
                            r.continue_()
                        elif r.request.url == "https://formspree.io/f/xrpgabye" and r.request.method == "POST":
                            payloads.append(parse_qs(r.request.post_data or ""))
                            r.fulfill(status=200, content_type="text/html", body="<p>Mock feedback received</p>")
                        else:
                            r.abort()
                    page.route("**/*", route)
                    path = ("/en/" if lang == "en" else "/") + "article-preventive-engineering-" + slug + ".html"
                    res = page.goto(base+path, wait_until="domcontentloaded")
                    assert res.status == 200, path
                    page.locator("form[data-fmea-quiz] button[type=submit]").first.wait_for()
                    assert page.locator("html").get_attribute("lang").startswith(lang), path
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), "Horizontal overflow: "+path
                    qs = page.locator("form[data-fmea-quiz]")
                    assert qs.count() == 2, path
                    for i in range(2):
                        q = qs.nth(i)
                        assert q.locator("input[type=radio]").count() == 4, path
                        key = int(q.get_attribute("data-key"))
                        feedback = q.locator("[data-quiz-feedback]")
                        submit = q.locator("button[type=submit]")
                        submit.scroll_into_view_if_needed()
                        assert feedback.is_hidden() and not q.evaluate("(f)=>f.checkValidity()"), path
                        submit.click()
                        assert feedback.is_hidden(), path
                        q.locator('input[value="'+str((key+1)%4)+'"]').check()
                        submit.click()
                        assert ("إجابة غير صحيحة" if lang=="ar" else "Not quite") in feedback.inner_text(), path
                        q.locator('input[value="'+str(key)+'"]').check()
                        assert feedback.is_hidden(), path
                        submit.click()
                        assert ("إجابة صحيحة" if lang=="ar" else "Correct.") in feedback.inner_text(), path
                        q.locator("button[type=reset]").click()
                        assert feedback.is_hidden() and q.locator(":checked").count()==0, path
                    form = page.locator("#reader-feedback form")
                    assert not form.evaluate("(f)=>f.checkValidity()"), path
                    form.locator("textarea").fill("Synthetic isolated QA test")
                    with page.expect_navigation():
                        form.locator("button[type=submit]").click()
                    assert payloads and payloads[0]["article_id"] == ["article-preventive-engineering-"+slug], path
                    assert payloads[0]["language"] == [lang], path
                    print("PASS", path, width, "quiz and intercepted feedback; no production submission")
                    page.close()
        browser.close()
finally:
    server.shutdown()
