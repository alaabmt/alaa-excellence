#!/usr/bin/env python3
"""Real-browser layout gate for a Preventive Engineering article pair.

  python3 scripts/check_fmea_article_layout.py --slug lung-sbrt-fmea --shots /tmp/shots

Opens the Arabic and English pages in Chromium at 320/360/390/430/768/1280/1440 px and checks
computed geometry (not only local CSS):
  - the page never scrolls horizontally;
  - every table sits inside a horizontal-scroll container that is no wider than the page;
  - quiz options: radio and text on the same line, radio on the START side of the text (right in
    Arabic, left in English), whole option at least 40px tall, form direction matches the language,
    keyboard selection works, answer text is hidden before checking;
  - feedback form fields are not wider than the page.
It saves element screenshots (first table, a wide table, quizzes, feedback) for visual review.
Screenshots must still be LOOKED AT; a pass here is not a visual approval, and it is not a real phone.
"""
import argparse, os, sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

WIDTHS = (320, 360, 390, 430, 768, 1280, 1440)
ROOT = Path(__file__).resolve().parent.parent


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--slug", required=True)
    ap.add_argument("--shots", required=True)
    a = ap.parse_args()
    shots = Path(a.shots)
    shots.mkdir(parents=True, exist_ok=True)
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=str(ROOT)))
    Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_port}"
    fails, notes = [], []
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH") or None)
            for lang in ("ar", "en"):
                path = ("/en/" if lang == "en" else "/") + f"article-preventive-engineering-{a.slug}.html"
                for w in WIDTHS:
                    page = browser.new_page(viewport={"width": w, "height": 900})
                    page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
                    res = page.goto(base + path, wait_until="load")
                    tag = f"{lang}@{w}"
                    if res.status != 200:
                        fails.append(f"{tag}: HTTP {res.status}")
                        page.close()
                        continue
                    if not page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"):
                        fails.append(f"{tag}: page scrolls horizontally ({page.evaluate('document.documentElement.scrollWidth')} > {w})")
                    bad = page.evaluate("""() => [...document.querySelectorAll('table')].map((t,i)=>{
                        let n=t.parentElement, c=null;
                        while(n && n!==document.body){const o=getComputedStyle(n).overflowX; if(o==='auto'||o==='scroll'){c=n;break;} n=n.parentElement;}
                        if(!c) return `table ${i+1}: no scroll container`;
                        const r=c.getBoundingClientRect();
                        if(r.right>innerWidth+1||r.left<-1) return `table ${i+1}: container exceeds viewport`;
                        return null;}).filter(Boolean)""")
                    fails += [f"{tag}: {m}" for m in bad]
                    forms = page.locator("form[data-fmea-quiz]")
                    for qi in range(forms.count()):
                        q = forms.nth(qi)
                        d = q.evaluate("f=>getComputedStyle(f).direction")
                        if d != ("rtl" if lang == "ar" else "ltr"):
                            fails.append(f"{tag} Q{qi+1}: computed direction is {d}")
                        rows = q.evaluate("""f=>[...f.querySelectorAll('label')].map(l=>{
                            const r=l.querySelector('input').getBoundingClientRect(), b=l.getBoundingClientRect();
                            const rg=document.createRange(); let has=false;
                            for(const n of l.querySelectorAll('span')){ if(n.textContent.trim()){rg.selectNodeContents(n);has=true;break;} }
                            if(!has){ for(const n of l.childNodes){ if(n.nodeType===3&&n.textContent.trim()){rg.selectNodeContents(n);has=true;break;} } }
                            const t=has?rg.getBoundingClientRect():null;
                            return {rx:r.left+r.width/2, ry:r.top+r.height/2, tx:t?t.left+t.width/2:null, tt:t?t.top:null, tb:t?t.bottom:null, h:b.height, inside:r.left>=b.left-1&&r.right<=b.right+1};})""")
                        for oi, r in enumerate(rows):
                            if r["tx"] is None:
                                fails.append(f"{tag} Q{qi+1} option {oi+1}: no span wrapping the text")
                                continue
                            start_ok = r["rx"] > r["tx"] if lang == "ar" else r["rx"] < r["tx"]
                            if not start_ok:
                                fails.append(f"{tag} Q{qi+1} option {oi+1}: radio is not on the start side of the text")
                            if not (r["tt"] - 2 <= r["ry"] <= r["tb"] + 2):
                                fails.append(f"{tag} Q{qi+1} option {oi+1}: radio is not on the same line as the text")
                            if r["h"] < 40:
                                fails.append(f"{tag} Q{qi+1} option {oi+1}: touch target {r['h']:.0f}px < 40")
                            if not r["inside"]:
                                fails.append(f"{tag} Q{qi+1} option {oi+1}: radio outside its label box")
                        fb = q.locator("[data-quiz-feedback]")
                        if not fb.is_hidden():
                            fails.append(f"{tag} Q{qi+1}: feedback visible before any answer")
                        q.locator("label").first.locator("input").focus()
                        page.keyboard.press("Space")
                        if q.locator("input:checked").count() != 1:
                            fails.append(f"{tag} Q{qi+1}: keyboard selection failed")
                        q.locator("button[type=reset]").click()
                    wide = page.evaluate("""() => [...document.querySelectorAll('form textarea,form input[type=email]')].filter(e=>e.getBoundingClientRect().right>innerWidth+1).length""")
                    if wide:
                        fails.append(f"{tag}: {wide} feedback field(s) wider than the viewport")
                    # screenshots
                    targets = {"table-first": "table.pe-table >> nth=0", "quiz": "section.fmea-quiz >> nth=0", "feedback": "#reader-feedback"}
                    tbls = page.locator("table.pe-table")
                    if tbls.count() > 5:
                        targets["table-wide"] = "table.pe-table >> nth=5"
                    for name, sel in targets.items():
                        loc = page.locator(sel)
                        if loc.count():
                            loc.first.scroll_into_view_if_needed()
                            loc.first.screenshot(path=str(shots / f"{a.slug}-{lang}-{w}-{name}.png"))
                    page.close()
                notes.append(f"{lang}: {len(WIDTHS)} widths checked")
            browser.close()
    finally:
        server.shutdown()
    for n in notes:
        print("ok  ", n)
    for f in fails[:80]:
        print("FAIL", f)
    print(f"layout gate: {'FAIL' if fails else 'PASS'} ({len(fails)} problem(s)); screenshots in {shots}; real-phone verification: NOT VERIFIED")
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
