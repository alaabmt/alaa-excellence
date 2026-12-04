#!/usr/bin/env python3
"""Rendered bilingual capability gateway and homepage access checks."""
import functools
import http.server
import json
from pathlib import Path
import threading
from playwright.sync_api import sync_playwright, expect

OUT = Path("editorial-qa/mobile-artifacts")
OUT.mkdir(parents=True, exist_ok=True)

class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

def main():
    results = []
    with http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        base = f"http://127.0.0.1:{server.server_port}"
        try:
            with sync_playwright() as p:
                browser = p.chromium.launch()
                for lang, prefix, direction in (("ar", "", "rtl"), ("en", "en/", "ltr")):
                    for width in (320, 390, 768, 1280):
                        page = browser.new_page(viewport={"width": width, "height": 844})
                        # Only local assets are needed to render the public site.
                        page.route("**/*", lambda route: route.continue_() if route.request.url.startswith(base + "/") else route.abort())
                        response = page.goto(base + "/" + prefix + "training.html", wait_until="load")
                        assert response and response.ok
                        expect(page.locator("html")).to_have_attribute("dir", direction)
                        expect(page.locator("main h1")).to_have_count(1)
                        expect(page.locator(".cap-center")).to_have_count(2)
                        expect(page.locator("#cap-center-cphq a.cap-center-cta")).to_have_attribute("href", "/cphq-free.html")
                        expect(page.locator("#cap-center-pmp a.cap-center-cta")).to_have_attribute("href", "/pmp-free.html?lang="+lang)
                        expect(page.locator("#cap-knowledge a")).to_have_count(10)
                        assert page.locator("main").evaluate("""e => {
                            const c = e.querySelector('#cap-centers');
                            const m = e.querySelector('#cap-methodology');
                            return !!(c.compareDocumentPosition(m) & Node.DOCUMENT_POSITION_FOLLOWING)
                              && [...e.querySelectorAll('#cap-knowledge a')].every(a => document.getElementById(a.hash.slice(1)))
                              && ['kirkpatrick','bloom','kolb','knowles','baldwin'].every(id => document.getElementById(id));
                        }""")
                        for selector in ("#cap-center-cphq a", "#cap-center-pmp a"):
                            rect = page.locator(selector).bounding_box()
                            assert rect and rect["height"] >= 44, (lang, width, selector, rect)
                        dimensions = page.evaluate("""() => ({
                            width: document.documentElement.clientWidth,
                            scroll: document.documentElement.scrollWidth,
                            centersTop: document.querySelector('#cap-centers').getBoundingClientRect().top,
                            firstCTA: document.querySelector('#cap-center-cphq a').getBoundingClientRect().bottom,
                            secondCTA: document.querySelector('#cap-center-pmp a').getBoundingClientRect().bottom
                        })""")
                        assert dimensions["scroll"] <= dimensions["width"] + 2, (lang, width, dimensions)
                        assert dimensions["centersTop"] < 844, (lang, width, dimensions)
                        page.screenshot(path=str(OUT / f"capability-gateway-{lang}-{width}.png"), full_page=True)
                        page.locator('#cap-knowledge a[href="#cap-learning-models"]').click()
                        expect(page).to_have_url(base+"/"+prefix+"training.html#cap-learning-models")
                        page.locator(".model-jump").first.click()
                        assert page.locator("details#kirkpatrick").get_attribute("open") is not None
                        page.goto(base + "/" + prefix + "index.html", wait_until="load")
                        expect(page.locator(".pathways-grid > .pathway-card")).to_have_count(8)
                        expect(page.locator(".capability-pathway .cap-pillar-main")).to_have_attribute("href", "/en/training.html" if lang == "en" else "training.html")
                        expect(page.locator(".cap-pillar-links a")).to_have_count(2)
                        expect(page.locator(".cap-pillar-links a").first).to_have_attribute("href", "/cphq-free.html")
                        expect(page.locator(".cap-pillar-links a").last).to_have_attribute("href", "/pmp-free.html?lang="+lang)
                        assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth + 2"), (lang, width, "home overflow")
                        page.locator(".capability-pathway").screenshot(path=str(OUT / f"capability-home-card-{lang}-{width}.png"))
                        # Follow the actual internal capability route; don't mutate learner sessions.
                        page.locator(".cap-pillar-main").click()
                        expect(page.locator("#cap-centers")).to_be_visible()
                        results.append({"language":lang,"width":width,"pass":True,**dimensions})
                        page.close()
                browser.close()
        finally:
            server.shutdown()
    (OUT / "capability-gateway-results.json").write_text(json.dumps(results, indent=2), encoding="utf-8")
    print(json.dumps(results, indent=2))
    print("PASS: Arabic and English capability gateway and homepage, all 8 viewport/language cases")

if __name__ == "__main__":
    main()
