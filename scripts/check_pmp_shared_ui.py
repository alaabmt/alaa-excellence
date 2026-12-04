import functools, hashlib, http.server, json, pathlib, threading
from playwright.sync_api import sync_playwright, expect

ROOT = pathlib.Path(__file__).resolve().parents[1]
FILES = ["pmp-profile.html","assets/js/pmp-profile.js","pmp-free.html","pmp-guest.html","pmp-registered.html","assets/js/pmp-mock.js","assets/css/pmp-mock.css","assets/css/cphq.css","assets/js/assessment-auth-client.js","assets/js/auth-config.js","assets/js/unified-navigation.js"]
OUT = ROOT / "editorial-qa" / "pmp-shared-ui"
OUT.mkdir(parents=True, exist_ok=True)
fingerprint = {f:hashlib.sha256((ROOT/f).read_bytes()).hexdigest() for f in FILES}
# Entirely synthetic fixture. Do not access production data or credentials.
MOCK = r"""
const make = (ar) => ({question:ar?'هذا سؤال تجريبي لاختبار عرض النص العربي على الشاشة. كيف نختار البديل الأنسب؟':'Synthetic layout test: Which alternative should the team select?', options:ar?['الخيار الأول لاختبار العرض','الخيار الثاني لاختبار العرض','الخيار الثالث لاختبار العرض','الخيار الرابع لاختبار العرض']:['First test option','Second test option','Third test option','Fourth test option']});
const feedback = ar => ({rationales:Array.from({length:4},(_,i)=>(ar?'تفسير تجريبي للخيار ':'Synthetic rationale ')+(i+1)),lesson:ar?'قاعدة تعليمية تجريبية':'Synthetic learning rule',feedback:{topic:ar?'موضوع تجريبي':'Synthetic topic',domain:ar?'العمليات':'Process',difficulty:ar?'سهل':'Easy',justification:ar?'تفسير عام تجريبي للنص العربي واختبار اتجاه العرض.':'Synthetic overall explanation.',mindset:[{number:1,title:ar?'مبدأ تجريبي':'Synthetic principle',explanation:ar?'شرح المبدأ للتأكد من سلامة العرض.':'Synthetic mindset explanation.'}],thinking:ar?'طريقة التفكير التجريبية':'Synthetic thinking',trap:ar?'خطأ تجريبي':'Synthetic trap'}});
const visual = ar => ({kind:'fishbone-scatter-v1',title:ar?'تفسير مرئي':'Visual explanation',intro:ar?'مثال تعليمي':'Educational example',causeTitle:ar?'مخطط الأسباب':'Cause diagram',effect:ar?'مشكلة':'Problem',causes:ar?['عامل أول','عامل ثان','عامل ثالث','عامل رابع']:['Factor one','Factor two','Factor three','Factor four'],causeCaption:ar?'أسباب محتملة':'Possible causes',scatterTitle:ar?'مخطط التشتت':'Scatter diagram',xLabel:ar?'متغير أول':'First variable',yLabel:ar?'متغير ثان':'Second variable',scatterCaption:ar?'علاقة محتملة':'Potential association',takeaway:ar?'الارتباط لا يثبت السببية':'Association is not causation',sampleLabel:ar?'بيانات افتراضية':'Illustrative data'});
function caseFixture(pos,ar){
 const scenario=ar?'هذا سيناريو اصطناعي مشترك لاختبار عرض حالة دراسية طويلة في الواجهة العربية. '.repeat(7)+'\n\nفقرة ثانية لفحص اتجاه النص والتفافه.':'This is a synthetic shared scenario for testing a long case study on responsive screens. '.repeat(7)+'\n\nA second paragraph tests wrapping and direction.';
 const header=ar?'دراسة الحالة 1 — السؤال '+pos+' من 3':'Case Study 1 — Question '+pos+' of 3';
 const prompt=ar?'سؤال الحالة التجريبي رقم '+pos+'؟':'Synthetic case prompt '+pos+'?';
 return {...make(ar),question:header+'\n\n'+scenario+'\n\n'+prompt};
}
function item(pos,selected,reveal){const isCase=new URLSearchParams(location.search).get('fixture')==='case'&&pos<=3;const q={...(isCase?caseFixture(pos,false):make(false)),position:pos,selected,ar:isCase?caseFixture(pos,true):make(true)};if(reveal){Object.assign(q,{correct_index:1,...feedback(false)});Object.assign(q.ar,feedback(true));if(pos===1){q.feedback.visual=visual(false);q.ar.feedback.visual=visual(true);}}return q;}
const profileComplete={id:'profile-full',state:'ended',started_at:'2026-12-01T09:00:00Z',finished_at:'2026-12-01T12:00:00Z',total:180,answered:180,eligible:true,correct:124,dashboard:{total:180,correct:124,incorrect:56,classified_tasks:180,breakdown:[{level:'domain',domain_code:'D1',code:'D1',en:'People',ar:'الأفراد',total:59,correct:48},{level:'domain',domain_code:'D2',code:'D2',en:'Process',ar:'العمليات',total:74,correct:51},{level:'domain',domain_code:'D3',code:'D3',en:'Business Environment',ar:'بيئة الأعمال',total:47,correct:25},{level:'task',domain_code:'D2',parent:'D2',code:'D2-T07',en:'Deliverable quality',ar:'جودة المخرجات',total:10,correct:4},{level:'topic',domain_code:'D2',parent:'D2-T07',code:'TOP-synthetic',en:'Synthetic topic',ar:'موضوع تجريبي',total:3,correct:1}]}};const profilePartial={id:'profile-partial',state:'ended',started_at:'2026-12-02T09:00:00Z',finished_at:'2026-12-02T12:00:00Z',total:180,answered:179,eligible:false};function profile(args){const full=args.p_mode==='exam';return {mode:args.p_mode,offset:0,limit:20,stats:{attempts:full?2:1,completed:full?1:0,best_correct:full?124:null,latest_correct:full?124:null,first_correct:full?124:null,trend:full?[{id:'profile-full',correct:124,date:profileComplete.finished_at}]:[]},history:full?[profilePartial,profileComplete]:[profilePartial],selected:args.p_attempt==='profile-partial'?profilePartial:full?profileComplete:null};}
export async function createAuthClient(){let a=null;return {auth:{getUser:async()=>({data:{user:{id:'synthetic-test-user',is_anonymous:false}},error:null})},rpc:async(name,args={})=>{let data;if(name==='pmp_mock_profile')data=profile(args);else if(name==='pmp_mock_catalog')data={available:180,target:180,preview:5,minutes:240};else if(name==='pmp_mock_preview')data=item(args.p_position,args.p_choice,args.p_choice!==null);else if(name==='pmp_mock_session'){const action=args.p_action;if(action==='start'){const fixture=new URLSearchParams(location.search).get('fixture');a={id:'fixture-'+args.p_mode,mode:args.p_mode,total:fixture==='short'?5:180,answers:Object.fromEntries(Array.from({length:fixture==='full'||fixture==='expired'||fixture==='partial'?179:0},(_,i)=>[i+1,i<124?1:0])),flags:{},finished:false,deadline:args.p_mode==='exam'?new Date(Date.now()+(fixture==='expired'?-1000:14400000)).toISOString():null};}if(action==='answer')a.answers[args.p_position]=args.p_choice;if(action==='finish'){a.finished=true;if(a.total===180&&Object.keys(a.answers).length===180){a.score=Object.values(a.answers).filter(i=>i===1).length;a.dashboard={total:180,correct:a.score,incorrect:180-a.score,classified_tasks:180,breakdown:[{level:'domain',domain_code:'D1',code:'D1',en:'People',ar:'الأفراد',total:59,correct:59},{level:'domain',domain_code:'D2',code:'D2',en:'Process',ar:'العمليات',total:74,correct:65},{level:'domain',domain_code:'D3',code:'D3',en:'Business Environment',ar:'بيئة الأعمال',total:47,correct:0},{level:'task',domain_code:'D3',parent:'D3',code:'D3-T01',en:'Project governance',ar:'حوكمة المشروع',total:47,correct:0},{level:'enabler',domain_code:'D3',parent:'D3-T01',code:'D3-T01-E01',en:'Governance framework',ar:'إطار الحوكمة',total:20,correct:0},{level:'topic',domain_code:'D3',parent:'D3-T01',code:'TOP-synthetic',en:'Synthetic topic',ar:'موضوع تجريبي',total:5,correct:0}]};}}if(action==='flag')a.flags[args.p_position]=args.p_flag;data={...a,server_now:new Date().toISOString()};if(args.p_position){const selected=a.answers[args.p_position]??null;Object.assign(data,item(args.p_position,selected,a.finished||(a.mode==='practice'&&selected!==null)));}}else throw Error('Unexpected RPC');return {data,error:null};}};}
"""
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Quiet,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f"http://127.0.0.1:{server.server_port}"
def layout(page,lang):
    expect(page.locator("html")).to_have_attribute("dir","rtl" if lang=="ar" else "ltr")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 2"), "horizontal page overflow"
    if page.locator("#question legend").count():
        assert page.locator("#question legend").evaluate("(e)=>e.getBoundingClientRect().width <= innerWidth"), "question overflow"
        if lang=="ar": assert page.locator("#question legend").evaluate("(e)=>getComputedStyle(e).textAlign")== "right"
def clean(page):
    expect(page.locator(".answer-star")).to_have_count(0)
    expect(page.locator("#feedback .mind-rule")).to_have_count(0)
    expect(page.locator("#feedback .pmp-visual")).to_have_count(0)
def revealed(page,wrong=False):
    expect(page.locator(".option-correct .answer-star")).to_have_text("★")
    expect(page.locator(".option-wrong")).to_have_count(1 if wrong else 0)
    expect(page.locator("#feedback .explain")).to_have_count(4)
    expect(page.locator("#feedback .mindset-row")).to_have_count(0)
    expect(page.get_by_role("heading", name="PMP Mindset Alignment", exact=True)).to_have_count(0)
    expect(page.get_by_role("heading", name="مبادئ التفكير المهني في إدارة المشاريع", exact=True)).to_have_count(0)
    expect(page.locator("#feedback .mind-rule")).to_be_visible()
    expect(page.locator("#feedback .pmp-visual svg")).to_have_count(2)
    lang=page.locator("html").get_attribute("lang")
    expect(page.locator("#feedback .pmp-visual h3")).to_have_text("تفسير مرئي" if lang=="ar" else "Visual explanation")
    assert page.locator("#feedback .pmp-visual").evaluate("(e)=>Array.from(e.querySelectorAll(\"svg\")).every(s=>s.getBoundingClientRect().right<=innerWidth+1 && s.getBoundingClientRect().left>=-1)"), "visual overflow"
    expect(page.locator("#feedback .answer-coaching" if wrong else "#feedback .answer-success")).to_be_visible()
with sync_playwright() as pw:
    browser=pw.chromium.launch(headless=True)
    for width in (390,768,1280):
        context=browser.new_context(viewport={"width":width,"height":900})
        page=context.new_page()
        page.route("**/assets/js/assessment-auth-client.js",lambda route:route.fulfill(status=200,content_type="text/javascript",body=MOCK))
        page.route("**/*",lambda route:route.fallback() if route.request.url.startswith(base) else route.abort())
        page.on("dialog",lambda d:d.accept())
        page.goto(base+"/pmp-free.html?lang=ar")
        expect(page.locator("#availability")).to_contain_text("180")
        layout(page,"ar")
        page.goto(base+"/pmp-guest.html?lang=en")
        expect(page.locator("#question input")).to_have_count(4);clean(page);layout(page,"en")
        page.locator("#question input").nth(0).check()
        page.locator("#lang-ar").click()
        expect(page.locator("#question input").nth(0)).to_be_checked();layout(page,"ar")
        page.locator("#question button[type=submit]").click()
        revealed(page,True);layout(page,"ar")
        page.screenshot(path=str(OUT/f"guest-wrong-ar-{width}.png"),full_page=True)
        page.locator("#lang-en").click();revealed(page,True);layout(page,"en")
        page.get_by_role("button",name="Try this question again").click()
        clean(page)
        page.locator("#question input").nth(1).check()
        page.locator("#question button[type=submit]").click();revealed(page)
        page.screenshot(path=str(OUT/f"guest-correct-en-{width}.png"),full_page=True)
        page.locator("#next").click()
        expect(page.locator("#question-number")).to_have_text("Question 2");clean(page)
        page.locator("#question input").nth(1).check();page.locator("#question button[type=submit]").click()
        expect(page.locator("#feedback .mind-rule")).to_be_visible()
        expect(page.locator("#feedback .pmp-visual")).to_have_count(0)
        page.goto(base+"/pmp-registered.html?mode=practice&lang=ar")
        expect(page.locator("#question input")).to_have_count(4);clean(page)
        page.locator("#question input").nth(1).check()
        page.locator("#question button[type=submit]").click();revealed(page);layout(page,"ar")
        page.goto(base+"/pmp-registered.html?mode=exam&lang=en")
        expect(page.locator("#question input")).to_have_count(4);clean(page)
        page.locator("#question input").nth(1).check()
        expect(page.locator("#status")).to_have_text("Answer saved.");clean(page)
        expect(page.locator("#timer")).not_to_be_empty()
        page.locator("#lang-ar").click()
        expect(page.locator("#question input").nth(1)).to_be_checked();clean(page);layout(page,"ar")
        page.locator("#finish").click()
        revealed(page);expect(page.locator("#result")).to_be_visible();layout(page,"ar")
        expect(page.locator(".pmp-dashboard")).to_have_count(0)
        page.screenshot(path=str(OUT/f"exam-review-ar-{width}.png"),full_page=True)
        # Use new browser storage for each independent synthetic attempt.
        for mode in ("practice","exam"):
            for fixture in ("partial","full"):
                page.evaluate("localStorage.clear()")
                page.goto(base+f"/pmp-registered.html?mode={mode}&lang=en&fixture={fixture}")
                expect(page.locator("#question input")).to_have_count(4)
                expect(page.locator(".pmp-dashboard")).to_have_count(0)
                if fixture=="full":
                    page.locator("#see-all").click()
                    page.locator("#navigator button").nth(179).click()
                    expect(page.locator("#question-number")).to_have_text("Question 180")
                    page.locator("#question input").nth(0).check()
                    if mode=="practice": page.locator("#question button[type=submit]").click()
                    expect(page.locator("#counter")).to_contain_text("180 answered")
                    expect(page.locator(".pmp-dashboard")).to_have_count(0)
                page.locator("#finish").click()
                expect(page.locator("#result")).to_be_visible()
                if fixture=="partial":
                    expect(page.locator(".pmp-dashboard")).to_have_count(0)
                    expect(page.locator("#result")).to_contain_text("179 / 180")
                else:
                    expect(page.locator(".pmp-dashboard")).to_be_visible()
                    expect(page.locator(".pmp-dashboard")).to_contain_text("124 / 180")
                    expect(page.locator(".pmp-dashboard-domain")).to_have_count(3)
                    page.locator(".pmp-dashboard-domain details summary").last.click()
                    expect(page.locator(".pmp-dashboard")).to_contain_text("Synthetic topic")
                    expect(page.locator(".pmp-dashboard")).to_contain_text("Not assessed")
                    layout(page,"en")
                    page.locator("#lang-ar").click()
                    expect(page.locator(".pmp-dashboard")).to_contain_text("تحليل الأداء الشخصي")
                    page.locator(".pmp-dashboard-domain details summary").last.click()
                    expect(page.locator(".pmp-dashboard")).to_contain_text("موضوع تجريبي")
                    layout(page,"ar")
                    page.screenshot(path=str(OUT/f"dashboard-{mode}-ar-{width}.png"),full_page=True)
        page.evaluate("localStorage.clear()")
        page.goto(base+"/pmp-registered.html?mode=practice&lang=en&fixture=short")
        expect(page.locator("#question input")).to_have_count(4)
        page.locator("#finish").click()
        expect(page.locator("#result")).to_be_visible()
        expect(page.locator(".pmp-dashboard")).to_have_count(0)
        page.evaluate("localStorage.clear()")
        page.goto(base+"/pmp-registered.html?mode=exam&lang=en&fixture=expired")
        expect(page.locator("#result")).to_be_visible(timeout=10000)
        expect(page.locator(".pmp-dashboard")).to_have_count(0)

        # Case grouping in practice: shared narrative, question-specific prompt,
        # pending selection and revealed feedback survive language switching.
        page.evaluate("localStorage.clear()")
        page.goto(base+"/pmp-registered.html?mode=practice&lang=en&fixture=case")
        expect(page.locator(".pmp-case-study h2")).to_have_text("Case Study 1")
        expect(page.locator(".pmp-case-progress")).to_have_text("Question 1 of 3 in this case")
        expect(page.locator("#question legend")).to_have_text("Synthetic case prompt 1?")
        expect(page.locator(".pmp-case-paragraph")).to_have_count(2)
        shared=page.locator(".pmp-case-context").inner_text()
        clean(page);layout(page,"en")
        page.locator(".pmp-case-context summary").click()
        expect(page.locator(".pmp-case-context")).not_to_have_attribute("open","")
        page.locator(".pmp-case-context summary").click()
        page.locator("#question input").nth(1).check()
        page.locator("#lang-ar").click()
        expect(page.locator(".pmp-case-study h2")).to_have_text("دراسة الحالة 1")
        expect(page.locator("#question legend")).to_have_text("سؤال الحالة التجريبي رقم 1؟")
        expect(page.locator("#question input").nth(1)).to_be_checked()
        assert page.locator(".pmp-case-study").evaluate("(e)=>getComputedStyle(e).direction")== "rtl"
        assert page.locator(".pmp-case-study").evaluate("(e)=>e.getBoundingClientRect().right<=innerWidth+1 && e.getBoundingClientRect().left>=-1")
        clean(page);layout(page,"ar")
        page.screenshot(path=str(OUT/f"case-practice-ar-{width}.png"),full_page=True)
        page.locator("#question button[type=submit]").click();revealed(page)
        page.locator("#lang-en").click();revealed(page)
        page.locator("#next").click()
        expect(page.locator(".pmp-case-progress")).to_have_text("Question 2 of 3 in this case")
        expect(page.locator("#question legend")).to_have_text("Synthetic case prompt 2?")
        assert page.locator(".pmp-case-context").inner_text()==shared
        clean(page)
        page.locator("#next").click()
        expect(page.locator(".pmp-case-progress")).to_have_text("Question 3 of 3 in this case")
        page.locator("#next").click()
        expect(page.locator(".pmp-case-study")).to_have_count(0)
        expect(page.locator("#question legend")).to_contain_text("Synthetic layout test")
        page.locator("#back").click()
        expect(page.locator(".pmp-case-progress")).to_have_text("Question 3 of 3 in this case")
        page.locator("#see-all").click()
        page.locator("#navigator button").first.click()
        expect(page.locator("#question input").nth(1)).to_be_checked();revealed(page)
        # Exam: preserve selected answer and timer, never reveal feedback early.
        page.evaluate("localStorage.clear()")
        page.goto(base+"/pmp-registered.html?mode=exam&lang=en&fixture=case")
        expect(page.locator(".pmp-case-study")).to_be_visible()
        clean(page)
        page.locator("#question input").nth(1).check()
        expect(page.locator("#status")).to_have_text("Answer saved.")
        clean(page)
        expect(page.locator("#timer")).not_to_be_empty()
        page.locator("#lang-ar").click()
        expect(page.locator("#question input").nth(1)).to_be_checked();clean(page);layout(page,"ar")
        expect(page.locator("#timer")).not_to_be_empty()
        page.locator("#next").click()
        expect(page.locator(".pmp-case-progress")).to_have_text("السؤال 2 من 3 في هذه الحالة")
        clean(page)
        page.locator("#back").click()
        expect(page.locator("#question input").nth(1)).to_be_checked();clean(page)
        page.locator("#finish").click()
        revealed(page);expect(page.locator(".pmp-case-study")).to_be_visible();layout(page,"ar")
        page.goto(base+"/pmp-profile.html?lang=en")
        expect(page.locator(".pmp-profile-diagnosis")).to_be_visible()
        expect(page.locator(".pmp-profile-priorities")).to_contain_text("Deliverable quality")
        expect(page.locator("[data-learning-code='TOP-synthetic']")).to_contain_text("Limited evidence")
        layout(page,"en")
        page.locator("#lang-ar").click()
        expect(page.locator(".pmp-profile-diagnosis")).to_contain_text("أين نقاط ضعفي؟")
        expect(page.locator(".pmp-profile-priorities")).to_contain_text("جودة المخرجات")
        layout(page,"ar")
        page.screenshot(path=str(OUT/f"profile-ar-{width}.png"),full_page=True)
        page.locator(".pmp-profile-attempt").first.click()
        expect(page.locator(".pmp-profile-diagnosis")).to_have_count(0)
        expect(page.locator("#profile-data")).to_contain_text("179 / 180")
        page.locator("#profile-practice").click()
        expect(page.locator(".pmp-profile-diagnosis")).to_have_count(0)
        expect(page.locator("#profile-data")).to_contain_text("تحليل الأداء مغلق")
        context.close()
    browser.close()
server.shutdown()
(OUT/"result.json").write_text(json.dumps({"status":"PASS","scope":"Actual Chromium on repository checkout, synthetic RPC only; not live production integration","widths":[390,768,1280],"sha256":fingerprint},indent=2))
print("PMP shared UI baseline PASS",json.dumps(fingerprint))
