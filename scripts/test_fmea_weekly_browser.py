"""Actual article HTML, Chromium viewports, quiz and isolated feedback success/failure."""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
SLUGS=["fmea-afmea-fta","oil-gas-digital-twin-fmmea"]
CFG="https://dqrsjhcfmpjhcxvtxosy.supabase.co/functions/v1/public-auth-config"
ENDPOINT="https://dqrsjhcfmpjhcxvtxosy.supabase.co/functions/v1/fmea-reader-feedback"
server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory="."))
Thread(target=server.serve_forever,daemon=True).start()
base="http://127.0.0.1:"+str(server.server_port)
try:
    with sync_playwright() as p:
        browser=p.chromium.launch()
        for lang in ("ar","en"):
            for width in (390,1280):
                for slug in SLUGS:
                    page=browser.new_page(viewport={"width":width,"height":850})
                    payloads=[]; state={"fail":True}
                    page.add_init_script("""window.__utterances=[]; Object.defineProperty(window,"speechSynthesis",{configurable:true,value:{getVoices:()=>[],speak:u=>{window.__utterances.push(u);u.onstart?.();},cancel:()=>{}}});window.SpeechSynthesisUtterance=class{constructor(text){this.text=text;}};""")
                    def route(r):
                        u=r.request.url
                        if u.startswith(base):r.continue_()
                        elif u==CFG:r.fulfill(json={"supabaseUrl":"https://dqrsjhcfmpjhcxvtxosy.supabase.co","supabaseAnonKey":"eyJ.mock.public"})
                        elif u==ENDPOINT:
                            payloads.append(r.request.post_data_json)
                            r.fulfill(status=503 if state["fail"] else 201,json={"ok":False} if state["fail"] else {"ok":True,"id":"00000000-0000-4000-8000-000000000001","status":"pending"})
                        else:r.abort()
                    page.route("**/*",route)
                    path=("/en/" if lang=="en" else "/")+"article-preventive-engineering-"+slug+".html"
                    res=page.goto(base+path,wait_until="domcontentloaded")
                    assert res.status==200,path
                    assert page.locator("html").get_attribute("lang").startswith(lang),path
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),"Overflow "+path
                    h1=page.locator("h1").inner_text().strip()
                    assert page.locator('meta[property="og:title"]').get_attribute("content")==h1
                    assert page.locator('meta[name="twitter:title"]').get_attribute("content")==h1
                    assert page.title().startswith(h1)
                    page.locator(".tenx-listen-btn").click()
                    assert page.locator("h1.tenx-reading-now").count()==1
                    assert page.locator(".tenx-floating-audio").is_visible()
                    page.locator(".tenx-floating-pause").click()
                    page.locator(".tenx-floating-pause").click()
                    page.evaluate("""() => {for(let i=0;i<20;i++){if(document.querySelector(".pe-lead.tenx-reading-now"))break;window.__utterances.at(-1)?.onend?.();}}""")
                    assert page.locator(".pe-lead.tenx-reading-now").count()==1, "Audio lead not read"
                    page.locator(".tenx-floating-stop").click()
                    assert not page.locator(".tenx-floating-audio").is_visible()
                    qs=page.locator("form[data-fmea-quiz]"); assert qs.count()==2
                    for i in range(2):
                        q=qs.nth(i); key=int(q.get_attribute("data-key"))
                        answer=q.locator("[data-quiz-feedback]"); submit=q.locator("button[type=submit]")
                        assert q.locator("input[type=radio]").count()==4 and answer.is_hidden() and not q.evaluate("(f)=>f.checkValidity()")
                        submit.click(); assert answer.is_hidden()
                        q.locator('input[value="'+str((key+1)%4)+'"]').check(); submit.click()
                        assert ("إجابة غير صحيحة" if lang=="ar" else "Not quite") in answer.inner_text()
                        q.locator('input[value="'+str(key)+'"]').check(); assert answer.is_hidden(); submit.click()
                        assert ("إجابة صحيحة" if lang=="ar" else "Correct.") in answer.inner_text()
                        q.locator("button[type=reset]").click(); assert answer.is_hidden() and q.locator(":checked").count()==0
                    f=page.locator("#reader-feedback form"); result=f.locator("[data-feedback-result]")
                    assert not f.evaluate("(f)=>f.checkValidity()")
                    f.locator("textarea").fill("Synthetic isolated QA test"); f.locator("button").click()
                    page.wait_for_function("document.querySelector('[data-feedback-result]').textContent.includes('"+("تعذّر" if lang=="ar" else "could not confirm")+"')")
                    assert f.locator("textarea").input_value()=="Synthetic isolated QA test"
                    state["fail"]=False; f.locator("button").click()
                    page.wait_for_function("document.querySelector('[data-feedback-result]').textContent.includes('"+("حُفظت" if lang=="ar" else "was saved")+"')")
                    assert f.locator("textarea").input_value()==""
                    assert len(payloads)==2 and payloads[0]["article_id"]=="article-preventive-engineering-"+slug and payloads[0]["language"]==lang
                    print("PASS",path,width,"quiz; isolated feedback failure/success/retention")
                    page.close()
        browser.close()
finally:server.shutdown()
