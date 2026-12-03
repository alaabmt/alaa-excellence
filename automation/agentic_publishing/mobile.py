"""Actual rendered browser QA on a localhost candidate; not audible TTS testing."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
from .controller import require

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

def check(root,slug,out):
    out.mkdir(parents=True,exist_ok=True)
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(Quiet,directory=str(root)))
    thread=Thread(target=server.serve_forever,daemon=True);thread.start()
    origin=f"http://127.0.0.1:{server.server_port}"
    results=[]
    try:
        with sync_playwright() as p:
            browser=p.chromium.launch()
            for lang in ("ar","en"):
                for width in (340,390,454):
                    page=browser.new_page(viewport={"width":width,"height":844},device_scale_factor=1)
                    failures=[]
                    page.route("**/*",lambda route: route.continue_() if urlsplit(route.request.url).netloc==urlsplit(origin).netloc else route.abort())
                    page.on("response",lambda r: failures.append(r.url) if r.status>=400 and r.url.startswith(origin+"/") else None)
                    path=("/en/" if lang=="en" else "/")+slug+".html"
                    response=page.goto(origin+path,wait_until="networkidle",timeout=30000)
                    require(response is not None and response.status==200,"candidate HTTP failed")
                    data=page.evaluate("""() => ({
                      viewport:document.documentElement.clientWidth,
                      pageWidth:document.documentElement.scrollWidth,
                      direction:document.documentElement.dir,
                      h1:!!document.querySelector('h1') && !!document.querySelector('h1').getBoundingClientRect().height,
                      cover:[...document.querySelectorAll('.story-cover img')].every(i=>i.complete&&i.naturalWidth===1200&&i.naturalHeight===630),
                      coverCount:document.querySelectorAll('.story-cover img').length,
                      listen:[...document.querySelectorAll('button')].some(x=>/استمع|Listen/i.test(x.textContent||'')&&x.getBoundingClientRect().height>0),
                      stop:[...document.querySelectorAll('button')].some(x=>/إيقاف|Stop/i.test(x.textContent||'')),
                      speed:!!document.querySelector('select[aria-label*="سرعة"],select[aria-label*="speed" i]')
                    })""")
                    page.screenshot(path=str(out/f"{lang}-{width}.png"),full_page=True)
                    data.update(lang=lang,width=width,failed_assets=failures)
                    results.append(data)
                    require(not failures and data["direction"]==("rtl" if lang=="ar" else "ltr") and data["pageWidth"]<=data["viewport"]+1 and data["h1"] and data["coverCount"]==1 and data["cover"] and data["listen"] and data["stop"] and data["speed"],"mobile candidate check failed: "+str(data))
                    page.close()
            browser.close()
    finally:
        server.shutdown();server.server_close();thread.join(timeout=3)
    return results
