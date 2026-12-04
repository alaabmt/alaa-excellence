import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFileSync} from "node:fs";
import {chromium} from "playwright";
const edge="http://127.0.0.1:8000/";
const accounts=["qa-legacy","qa-creator"];
const server=createServer((req,res)=>{
 if(req.url.startsWith("/live/")){res.setHeader("content-type","text/html");return res.end(readFileSync("live/index.html"))}
 res.statusCode=404;res.end();
});
await new Promise(r=>server.listen(8765,"127.0.0.1",r));
const base="http://127.0.0.1:8765/live/";
let browser;
async function api(token,action,args={}){
 const res=await fetch(edge,{method:"POST",headers:{"content-type":"application/json",...(token?{authorization:"Bearer "+token}:{})},body:JSON.stringify({action,...args})});
 return {status:res.status,body:await res.json()};
}
const ok=async(t,a,b)=>{const r=await api(t,a,b);assert.equal(r.status,200,a+" "+JSON.stringify(r.body));return r.body};
const deny=async(t,a,b)=>{const r=await api(t,a,b);assert.equal(r.status,403,a+" must reject foreign content")};
try{
 browser=await chromium.launch({headless:true});
 const contexts=[],pages=[],ids=[],sessions=[],titles=["QA legacy owner private","QA independent creator private"];
 for(let i=0;i<2;i++){
  const token=accounts[i],ctx=await browser.newContext({viewport:i?{width:390,height:844}:{width:1280,height:800}});
  contexts.push(ctx);
  await ctx.route("**/assets/js/assessment-auth-client.js",r=>r.fulfill({contentType:"application/javascript",body:"export async function createAuthClient(){return {auth:{getSession:async()=>({data:{session:{access_token:"+JSON.stringify(token)+"}},error:null})}}}"}));
  await ctx.route("**/*",async r=>{
   const u=new URL(r.request().url());
   if(u.hostname==="127.0.0.1"||u.pathname.endsWith("/assets/js/assessment-auth-client.js"))return r.fallback();
   if(u.pathname.endsWith("/functions/v1/tamayuz-live")){
    const response=await fetch(edge,{method:r.request().method(),headers:{"content-type":"application/json",authorization:r.request().headers().authorization||""},body:r.request().postData()});
    return r.fulfill({status:response.status,contentType:"application/json",body:await response.text(),headers:{"access-control-allow-origin":"*"}});
   }
   return r.abort();
  });
  const p=await ctx.newPage();pages.push(p);
  await p.goto(base+"?admin=1",{waitUntil:"domcontentloaded"});
  await p.locator("#pd-create-toggle").click();
  await p.locator("#title").fill(titles[i]);
  await p.locator("#create").click();
  await p.locator(".pd-presentation h2").filter({hasText:titles[i]}).waitFor();
  const list=await ok(token,"list");
  const id=list.presentations.find(x=>x.title===titles[i]).id;ids.push(id);
  await ok(token,"add_question",{presentation_id:id,prompt:"Private question "+i,kind:"choice",options:["A","B"],correct_answer:"A"});
  const ranking=await ok(token,"add_question",{presentation_id:id,prompt:"QA convert ranking "+i,kind:"ranking",options:["First","Second"]});
  await p.goto(base+"?admin=1&presentation="+id,{waitUntil:"domcontentloaded"});
  await p.locator('[data-expand="'+ranking.question.id+'"]').click();
  await p.locator('[data-edit="'+ranking.question.id+'"]').click();
  await p.locator('[data-edit-kind="'+ranking.question.id+'"]').selectOption("choice");
  assert.equal(await p.locator('[data-edit-options="'+ranking.question.id+'"]').inputValue(),"First\nSecond");
  await p.locator('[data-edit-correct="'+ranking.question.id+'"]').selectOption("First");
  await p.locator('[data-save="'+ranking.question.id+'"]').click();
  await p.locator('[data-edit="'+ranking.question.id+'"]').waitFor();
  let converted=(await ok(token,"list_questions",{presentation_id:id})).questions.find(q=>q.id===ranking.question.id);
  assert.equal(converted.kind,"choice");assert.deepEqual(converted.options,["First","Second"]);assert.equal(converted.correct_answer,"First");
  for(const [kind,options] of [["rating",[]],["text",[]],["text",["__wordcloud__"]],["ranking",["X","Y"]],["choice",["X","Y"]]]){
   await ok(token,"update_question",{presentation_id:id,question_id:ranking.question.id,prompt:converted.prompt,kind,options,correct_answer:""});
   converted=(await ok(token,"list_questions",{presentation_id:id})).questions.find(q=>q.id===ranking.question.id);
   assert.equal(converted.kind,kind);assert.deepEqual(converted.options,options);assert.equal(converted.correct_answer,null);
  }
  const sess=await ok(token,"new_session",{presentation_id:id,label:"QA voting session "+i});sessions.push(sess);
  await p.goto(base+"?admin=1&presentation="+id+"&tab=sessions",{waitUntil:"domcontentloaded"});
  await p.locator("#qm-sessions .sc-card").first().waitFor();
  assert.match(await p.locator("#qm-sessions").innerText(),/QA voting session/);
  assert.equal(await p.locator("#qm-sessions [data-open]").count()+await p.locator("#qm-sessions [data-resume]").count(),1);
  assert.equal(await p.locator("#qm-sessions [data-remove-session]").isVisible(),false);
  await p.locator("#qm-sessions summary").click();
  assert.equal(await p.locator("#qm-sessions [data-remove-session]").isVisible(),true);
  await p.locator("#qm-sessions summary").click();
  const startButton=p.locator("#start");
  await startButton.hover();assert.equal(await p.locator("#live-tooltip").isVisible(),false);
  await p.waitForTimeout(2100);assert.equal(await p.locator("#live-tooltip").isVisible(),true);
  await p.keyboard.press("Escape");assert.equal(await p.locator("#live-tooltip").isVisible(),false);
  await startButton.locator("..").locator(".live-help-info").click();assert.equal(await p.locator("#live-tooltip").isVisible(),true);
  await p.keyboard.press("Escape");
  await p.locator("#qm-sessions [data-share]").click();await p.locator("#share-voting-url").waitFor();assert.match(await p.locator("#share-voting-url").inputValue(),/code=/);await p.locator("dialog [data-cancel]").click();
  await startButton.click();await p.locator("#voting-name").waitFor();await p.locator("dialog [data-cancel]").click();
  await p.locator("#qm-settings").click();await p.locator("#project-locale").selectOption("ar");await p.locator("dialog [type=submit]").click();await p.locator("dialog").waitFor({state:"detached"});
  const ws=await ok(token,"presentation_workspace",{presentation_id:id});assert.equal(ws.presentation.locale,"ar");assert.equal(ws.total_sessions,1);assert.equal(ws.total_votes,0);
  await p.locator("#language").click();await p.waitForFunction(()=>document.documentElement.dir==="rtl");await p.locator("#qm-sessions .sc-card").first().waitFor();assert.match(await p.locator("#qm-sessions").innerText(),/عرض الأسئلة والتصويت/);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  await p.locator("#language").click();await p.waitForFunction(()=>document.documentElement.dir==="ltr");
  await ok(token,"control",{session_id:sess.session.id,question_id:ranking.question.id,state:"open"});
  const locked=await api(token,"update_question",{presentation_id:id,question_id:ranking.question.id,prompt:converted.prompt,kind:"rating",options:[]});
  assert.equal(locked.status,409,"active question format protected");
  await ok(token,"control",{session_id:sess.session.id,state:"closed"});
  await p.goto(base+"?admin=1",{waitUntil:"domcontentloaded"});
 }
 for(let i=0;i<2;i++){
  const token=accounts[i],other=1-i,p=pages[i];
  await p.reload({waitUntil:"domcontentloaded"});
  await p.locator(".pd-presentation h2").filter({hasText:titles[i]}).waitFor();
  assert.equal(await p.locator(".pd-presentation h2").filter({hasText:titles[other]}).count(),0);
  const list=await ok(token,"list");
  assert.ok(list.presentations.some(x=>x.id===ids[i]));assert.ok(!list.presentations.some(x=>x.id===ids[other]));
  const sl=await ok(token,"list_sessions");
  assert.ok(sl.sessions.some(x=>x.id===sessions[i].session.id));assert.ok(!sl.sessions.some(x=>x.id===sessions[other].session.id));
  const foreign={presentation_id:ids[other]},foreignSession={session_id:sessions[other].session.id};
  for(const action of ["presentation_workspace","list_questions","add_question","update_question","reorder_questions","rename_presentation","delete_presentation","new_session","upload_question_image","set_reveal_defaults"])await deny(token,action,foreign);
  for(const action of ["present","control","reactivate_session","reset_session_votes","review_results","rename_session","delete_session","before_after","timer_start","timer_reset","qna_presenter_list","qna_toggle","qna_moderate"])await deny(token,action,foreignSession);
  await deny(token,"session_analytics",{...foreign,...foreignSession});
  const mismatch=await api(token,"session_analytics",{presentation_id:ids[i],...foreignSession});assert.ok([403,404].includes(mismatch.status),"mismatched session must not return data");
  await ok(token,"presentation_workspace",{presentation_id:ids[i]});
  await ok(token,"present",{session_id:sessions[i].session.id});
  await p.goto(base+"?admin=1&presentation="+ids[other],{waitUntil:"domcontentloaded"});
  await p.getByText("Owner authorization required",{exact:false}).first().waitFor();
  assert.equal(await p.getByText("Private question "+other,{exact:false}).count(),0);
  // A private presenter link is explicit session-scoped delegation, not library access.
  await ok(token,"present",{...foreignSession,presenter_token:sessions[other].presenter_token});
  await deny(null,"present",{session_id:sessions[i].session.id,presenter_token:sessions[other].presenter_token});
 }
 await deny(null,"create",{title:"unauthenticated"});
 assert.equal((await api(null,"owner_status")).body.owner,false);
 console.log("PASS: real Edge source and PostgreSQL/PostgREST isolation, two Chromium contexts, both directions including legacy platform owner; authentication is synthetic on loopback.");
}finally{if(browser)await browser.close();server.close()}
