"""Private Mock 2 and Mock 3 draft review browser checks; synthetic data only."""
import functools
import http.server
import json
import pathlib
import threading
from playwright.sync_api import sync_playwright, expect

ROOT=pathlib.Path(__file__).resolve().parents[1]
OUT=ROOT/"editorial-qa"/"pmp-shared-ui"
OUT.mkdir(parents=True,exist_ok=True)
MOCK=r"""
const fixture=new URLSearchParams(location.search).get('fixture');
const stems={ar:'يطوّر الفريق تطبيقًا رقميًا. يتأخر التسليم. توجد فجوة في المهارات. ما الإجراء المناسب؟',en:'The team builds a digital app. Delivery is delayed. A skills gap exists. What action is appropriate?'};
const q=(lang,pos)=>({question:pos<=12?(lang==='ar'?'دراسة الحالة 1 — السؤال '+pos+'\n\n':'Case study 1 — Question '+pos+'\n\n')+stems[lang]:stems[lang],options:lang==='ar'?['التدريب المتخصص','زيادة التقارير','تأجيل العمل','تغيير النطاق']:['Focused training','More reporting','Defer work','Change scope']});
const explanation=(lang,pos)=>({rationales:lang==='ar'?['يعالج السبب','يعرض المشكلة','يؤجل المشكلة','لا يعالج السبب']:['Addresses the cause','Reports the issue','Defers the issue','Does not address the cause'],lesson:lang==='ar'?'عالج السبب المثبت.':'Address the established cause.',feedback:{justification:lang==='ar'?'التدريب يعالج فجوة المهارات.':'Training addresses the skills gap.',thinking:lang==='ar'?'حدّد السبب.':'Identify the cause.',trap:lang==='ar'?'لا تخلط بين العَرَض والسبب.':'Do not confuse symptoms and causes.'},visual_analysis:{version:1,highlights:(lang==='ar'?['تطبيقًا رقميًا','يتأخر التسليم','فجوة في المهارات','ما الإجراء المناسب؟']:['digital app','Delivery is delayed','skills gap','What action is appropriate?']).map((quote,i)=>({role:['context','problem','cause','ask'][i],quote})),breakdown:[{role:'problem',text:lang==='ar'?'يتأخر التسليم':'Delivery is delayed'}],reasoning:[{role:'problem',text:lang==='ar'?'التأخير':'Delay'},{role:'analysis',text:lang==='ar'?'فجوة المهارات':'Skills gap'},{role:'solution',text:lang==='ar'?'التدريب':'Training'}]}});
export async function createAuthClient(){return {auth:{getUser:async()=>({data:{user:fixture==='signedout'?null:{id:'fixture',is_anonymous:fixture==='anonymous'}},error:null})},rpc:async(name,args)=>{if(name!=='pmp_mock2_draft_review_v2')throw Error('Unexpected RPC');window.__reviewCalls=(window.__reviewCalls||[]).concat([{name,...args}]);if(fixture==='denied')return {data:{error:'review_access_required'},error:null};const pos=args.p_position,selected=args.p_choice,total=fixture==='full'?180:57;let a={position:pos,total,target:180,...q('en',pos),ar:q('ar',pos)};if(selected!==null){a={...a,selected,correct_index:0,...explanation('en',pos),ar:{...a.ar,...explanation('ar',pos)}}}if(fixture==='unsafe')a.correct_index=0;return {data:a,error:null};}}}
"""

def assert_semantic_colors(page):
    for role, fg, bg in (
        ("context", "rgb(21, 61, 120)", "rgb(219, 234, 254)"),
        ("problem", "rgb(153, 27, 27)", "rgb(254, 226, 226)"),
        ("cause", "rgb(133, 77, 14)", "rgb(254, 243, 199)"),
        ("ask", "rgb(91, 33, 182)", "rgb(237, 233, 254)"),
    ):
        mark = page.locator("mark.dr-"+role)
        expect(mark).to_have_count(1)
        expect(mark).to_have_css("color", fg)
        expect(mark).to_have_css("background-color", bg)
        expect(mark).to_have_css("font-weight", "700")

def main(mock=2):
    records=[]
    route_path="/pmp-draft-review.html" if mock==2 else "/pmp-mock3-draft-review.html"
    rpc_name="pmp_mock2_draft_review_v2" if mock==2 else "pmp_mock3_draft_review_v2"
    partial_total=57 if mock==2 else 100
    mock_js=MOCK.replace("pmp_mock2_draft_review_v2",rpc_name).replace("180:57",f"180:{partial_total}")
    if mock==3:
        mock_js=mock_js.replace("selected=args.p_choice", "selected=args.p_choices")
        mock_js=mock_js.replace("if(selected!==null){a={...a,selected,correct_index:0,...explanation('en',pos),ar:{...a.ar,...explanation('ar',pos)}}}", """const need=pos===74?3:pos===93?2:1;const multi=need>1;
a.question_type=multi?'multiple_response':'single_answer';a.required_selections=need;
if([22,54,55].includes(pos)){const j=pos===55?1:0;a.options[j]='Monte Carlo simulation';a.ar.options[j]='محاكاة مونت كارلو';}
if(multi){a.options.push('Fifth test option');a.ar.options.push('الخيار الخامس');}
if(selected!==null){if(!Array.isArray(selected)||selected.length!==need||new Set(selected).size!==need||selected.some(i=>!Number.isInteger(i)||i<0||i>=a.options.length))return {data:{error:'invalid_review_request'},error:null};
a={...a,selected_indices:[...selected].sort((a,b)=>a-b),correct_indices:need===3?[0,2,4]:need===2?[0,4]:[0],...explanation('en',pos),ar:{...a.ar,...explanation('ar',pos)}};
if(multi){a.rationales.push('Fifth explanation');a.ar.rationales.push('تفسير الخيار الخامس');}}
""")
        mock_js=mock_js.replace("if(fixture==='unsafe')a.correct_index=0;", "if(fixture==='unsafe')a.correct_indices=[0];if(fixture==='unsafe-lesson')a.ar.lesson='hidden';")
        assert "args.p_choices" in mock_js and "question_type=multi" in mock_js
    # Synthetic conceptual test; no production question or answer mapping.
    mock_js=mock_js.replace("return {data:a,error:null};", "if(pos===15){a.question+=' CPI';a.ar.question+=' CPI';}if(pos===16){a.options[1]='Earned Value Management';a.ar.options[1]='إدارة القيمة المكتسبة';}return {data:a,error:null};")
    prefix="draft-review" if mock==2 else "mock3-draft-review"
    handler=functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(ROOT))
    with http.server.ThreadingHTTPServer(("127.0.0.1",0),handler) as server:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        base=f"http://127.0.0.1:{server.server_port}"
        with sync_playwright() as p:
            browser=p.chromium.launch()
            for width in (320,390,768,1280):
                page=browser.new_page(viewport={"width":width,"height":844})
                page.route("**/assets/js/assessment-auth-client.js",lambda route:route.fulfill(status=200,content_type="text/javascript",body=mock_js))
                page.route("**/*",lambda route:route.fallback() if route.request.url.startswith(base+"/") else route.abort())
                page.goto(base+route_path+"?lang=ar")
                expect(page.locator("#dr-review")).to_be_visible()
                expect(page.locator("html")).to_have_attribute("dir","rtl")
                expect(page.locator("#dr-counter")).to_have_text(f"السؤال 1 من {partial_total}")
                expect(page.locator("#dr-feedback")).to_be_hidden()
                expect(page.locator("mark")).to_have_count(0)
                page.locator('#dr-options input').nth(0).check()
                page.locator("#dr-reveal").click()
                assert_semantic_colors(page)
                page.locator("#dr-position").select_option("13")
                expect(page.locator("#dr-counter")).to_have_text(f"السؤال 13 من {partial_total}")
                expect(page.locator("#dr-reveal")).to_be_disabled()
                page.locator('#dr-options input').nth(1).check()
                page.locator("#lang-en").click()
                expect(page.locator("html")).to_have_attribute("dir","ltr")
                expect(page.locator('#dr-options input').nth(1)).to_be_checked()
                expect(page.locator("#dr-feedback")).to_be_hidden()
                expect(page.locator("mark")).to_have_count(0)
                page.locator("#dr-reveal").click()
                expect(page.locator("#dr-feedback")).to_be_visible()
                expect(page.locator("mark")).to_have_count(4)
                assert_semantic_colors(page)
                expect(page.locator(".dr-rationale")).to_have_count(4)
                expect(page.locator(".dr-best")).to_have_count(1)
                expect(page.locator(".dr-wrong")).to_have_count(1)
                expect(page.locator("#dr-feedback > section > h2")).to_have_text(["Question after analysis","1. Question breakdown","2. Option analysis","3. Think Like a PMP","4. Exam Trap","5. PMP Mindset Rule"])
                expect(page.locator(".dr-breakdown-row .dr-dot")).to_have_count(1)
                expect(page.locator(".dr-thinking .dr-reason-arrow")).to_have_count(2)
                expect(page.locator(".dr-thinking .dr-analysis")).to_have_css("background-color","rgb(254, 243, 199)")
                expect(page.locator(".dr-best .dr-star")).to_have_count(1)
                expect(page.locator(".dr-selected-wrong")).to_have_count(1)
                expect(page.locator(".dr-rule-primary")).to_have_text("Address the established cause.")
                expect(page.locator(".dr-rule-secondary")).to_have_text("عالج السبب المثبت.")
                expect(page.locator(".dr-rule-secondary")).to_have_attribute("dir","rtl")
                assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth+2")
                page.screenshot(path=str(OUT/f"{prefix}-en-{width}.png"),full_page=True)
                page.locator("#lang-ar").click()
                expect(page.locator("#dr-counter")).to_have_text(f"السؤال 13 من {partial_total}")
                expect(page.locator("mark")).to_have_count(4)
                assert_semantic_colors(page)
                expect(page.locator("#dr-feedback > section > h2")).to_have_text(["نص السؤال بعد التحليل","1. تفكيك السؤال","2. تحليل الخيارات","3. فكّر كمحترف في إدارة المشاريع","4. مصيدة الاختبار | (Exam Trap)","5. قاعدة التفكير المهني | (PMP Mindset)"])
                expect(page.locator(".dr-thinking .dr-reason-arrow")).to_have_count(2)
                expect(page.locator(".dr-rule-primary")).to_have_text("عالج السبب المثبت.")
                expect(page.locator(".dr-rule-secondary")).to_have_text("Address the established cause.")
                expect(page.locator(".dr-rule-secondary")).to_have_attribute("dir","ltr")
                assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth+2")
                page.screenshot(path=str(OUT/f"{prefix}-ar-{width}.png"),full_page=True)
                page.locator("#dr-reset").click()
                expect(page.locator("#dr-feedback")).to_be_hidden()
                expect(page.locator("mark")).to_have_count(0)
                expect(page.locator("#dr-reveal")).to_be_disabled()
                page.locator("#dr-next").click()
                expect(page.locator("#dr-counter")).to_have_text(f"السؤال 14 من {partial_total}")
                page.locator("#dr-position").select_option("15")
                expect(page.locator(".pmp-evm-concept")).to_have_count(0)
                page.locator('#dr-options input').nth(1).check()
                expect(page.locator(".pmp-evm-concept")).to_have_count(0)
                page.locator("#dr-reveal").click()
                expect(page.locator(".pmp-evm-concept")).to_be_visible()
                expect(page.locator(".pmp-evm-concept h2")).to_have_text("افهم المفهوم: إدارة القيمة المكتسبة (EVM)")
                expect(page.locator(".pmp-evm-concept progress")).to_have_count(3)
                expect(page.locator(".pmp-evm-concept")).to_contain_text("172,500")
                assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth+2")
                page.locator("#lang-en").click()
                expect(page.locator(".pmp-evm-concept h2")).to_have_text("Understand the Concept: Earned Value Management (EVM)")
                expect(page.locator(".pmp-evm-concept")).to_contain_text("1.50")
                assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth+2")
                page.screenshot(path=str(OUT/f"{prefix}-evm-en-{width}.png"),full_page=True)
                page.locator("#lang-ar").click()
                page.screenshot(path=str(OUT/f"{prefix}-evm-ar-{width}.png"),full_page=True)
                page.locator("#dr-reset").click()
                expect(page.locator(".pmp-evm-concept")).to_have_count(0)
                page.locator("#dr-position").select_option("16")
                page.locator('#dr-options input').nth(1).check()
                page.locator("#dr-reveal").click()
                expect(page.locator("#dr-feedback")).to_be_visible()
                expect(page.locator(".pmp-evm-concept")).to_have_count(0)
                if mock==3:
                    for concept_pos in (22,54):
                        page.locator("#dr-position").select_option(str(concept_pos))
                        expect(page.locator(".dr-mc")).to_have_count(0)
                        page.locator('#dr-options input').nth(1).check()
                        expect(page.locator(".dr-mc")).to_have_count(0)
                        page.locator("#dr-reveal").click()
                        expect(page.locator(".dr-mc")).to_be_visible()
                        expect(page.locator(".dr-mc h2")).to_have_text("افهم المفهوم: محاكاة مونت كارلو")
                        expect(page.locator(".dr-mc-table")).to_have_count(2)
                        expect(page.locator(".dr-mc progress")).to_have_count(13)
                        expect(page.locator(".dr-mc-figure progress")).to_have_count(10)
                        assert page.evaluate("Array.from(document.querySelectorAll('.dr-mc-figure progress')).reduce((a,p)=>a+p.value,0)===10000")
                        assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth+2")
                        page.locator("#lang-en").click()
                        expect(page.locator(".dr-mc h2")).to_have_text("Understand the Concept: Monte Carlo Simulation")
                        expect(page.locator(".dr-mc")).to_contain_text("60.74%")
                        expect(page.locator(".dr-mc")).to_contain_text("81.59%")
                        expect(page.locator(".dr-mc")).to_contain_text("94.28%")
                        assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth+2")
                        page.screenshot(path=str(OUT/f"mock3-concept-en-{width}.png"),full_page=True)
                        page.locator("#lang-ar").click()
                        page.screenshot(path=str(OUT/f"mock3-concept-ar-{width}.png"),full_page=True)
                        page.locator("#dr-reset").click()
                        expect(page.locator(".dr-mc")).to_have_count(0)
                    page.locator("#dr-position").select_option("55")
                    page.locator('#dr-options input').nth(1).check()
                    page.locator("#dr-reveal").click()
                    expect(page.locator("#dr-feedback")).to_be_visible()
                    expect(page.locator(".dr-mc")).to_have_count(0)
                    page.locator("#dr-position").select_option("74")
                    expect(page.locator("#dr-counter")).to_have_text("السؤال 74 من 100")
                    expect(page.locator('#dr-options input[type="checkbox"]')).to_have_count(5)
                    expect(page.locator("#dr-selection-hint")).to_have_text("اختر 3 إجابات (0 مختارة).")
                    expect(page.locator("#dr-reveal")).to_be_disabled()
                    page.locator('#dr-options input').nth(0).check()
                    page.locator('#dr-options input').nth(1).check()
                    expect(page.locator("#dr-reveal")).to_be_disabled()
                    page.locator("#lang-en").click()
                    expect(page.locator("#dr-selection-hint")).to_have_text("Select 3 answers (2 selected).")
                    expect(page.locator('#dr-options input:checked')).to_have_count(2)
                    page.locator('#dr-options input').nth(4).check()
                    expect(page.locator("#dr-reveal")).to_be_enabled()
                    expect(page.locator('#dr-options input').nth(2)).to_be_disabled()
                    page.locator('#dr-options input').nth(1).uncheck()
                    expect(page.locator("#dr-reveal")).to_be_disabled()
                    page.locator('#dr-options input').nth(3).check()
                    expect(page.locator("#dr-feedback")).to_be_hidden()
                    page.locator("#dr-reveal").click()
                    expect(page.locator("#dr-feedback")).to_be_visible()
                    expect(page.locator(".dr-rationale")).to_have_count(5)
                    expect(page.locator(".dr-best")).to_have_count(3)
                    expect(page.locator(".dr-wrong")).to_have_count(1)
                    assert_semantic_colors(page)
                    assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth+2")
                    assert page.evaluate("window.__reviewCalls.at(-1).p_choices.join(',') === '0,3,4'")
                    page.locator("#lang-ar").click()
                    expect(page.locator(".dr-best")).to_have_count(3)
                    expect(page.locator('#dr-options input:checked')).to_have_count(3)
                    assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth+2")
                    page.locator("#dr-reset").click()
                    expect(page.locator('#dr-options input:checked')).to_have_count(0)
                    expect(page.locator("#dr-feedback")).to_be_hidden()
                    page.locator("#dr-position").select_option("93")
                    expect(page.locator("#dr-selection-hint")).to_have_text("اختر 2 إجابات (0 مختارة).")
                    page.locator('#dr-options input').nth(0).check()
                    page.locator('#dr-options input').nth(4).check()
                    page.locator("#dr-reveal").click()
                    expect(page.locator(".dr-best")).to_have_count(2)
                    expect(page.locator(".dr-wrong")).to_have_count(0)
                    page.locator("#dr-next").click()
                    expect(page.locator('#dr-options input[type="radio"]')).to_have_count(4)
                    expect(page.locator("#dr-feedback")).to_be_hidden()
                page.locator("#dr-position").select_option(str(partial_total))
                expect(page.locator("#dr-counter")).to_have_text(f"السؤال {partial_total} من {partial_total}")
                expect(page.locator("#dr-next")).to_be_disabled()
                assert page.evaluate("(name)=>window.__reviewCalls.every(x=>x.name===name)",rpc_name)
                expect(page.locator("#dr-position option")).to_have_count(partial_total)
                expect(page.locator("#dr-progress")).to_have_text(f"المسودات المتاحة: {partial_total} / 180")
                page.goto(base+route_path+"?lang=en&fixture=full")
                expect(page.locator("#dr-position option")).to_have_count(180)
                page.locator("#dr-position").select_option("180")
                expect(page.locator("#dr-counter")).to_have_text("Question 180 of 180")
                expect(page.locator("#dr-next")).to_be_disabled()
                for fixture in (("signedout","anonymous","denied","unsafe","unsafe-lesson") if mock==3 else ("signedout","anonymous","denied","unsafe")):
                    page.goto(base+route_path+"?lang=en&fixture="+fixture)
                    expect(page.locator("#dr-login")).to_be_visible()
                    expect(page.locator("#dr-review")).to_be_hidden()
                    expect(page.locator("mark")).to_have_count(0)
                    expect(page.locator("#dr-feedback")).to_be_hidden()
                    expect(page.locator("#dr-login")).to_have_attribute("href","/account/login.html?lang=en&next=%2F"+route_path[1:]+"%3Flang%3Den")
                records.append({"width":width,"languages":["ar","en"],"visual_marks":4,"access_checks":"PASS"})
                page.close()
            browser.close()
    (OUT/f"{prefix}-result.json").write_text(json.dumps(records,indent=2))
    print("Private draft review synthetic browser tests PASS",json.dumps(records))
if __name__=="__main__":
    main(2)
    main(3)
