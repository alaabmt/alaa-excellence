import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
for(const file of ["live/backend/index.ts","live/stage1/tamayuz-live.edge.ts"]){
 const source=readFileSync(file,"utf8");
 const raw=source.slice(source.indexOf("async function scopeAllows("),source.indexOf("const validResourceId="));
 const js=raw.replace("actor:any,action:string,b:any,ownsPresentation:(id:string)=>Promise<boolean>,ownsSession:(id:string)=>Promise<boolean>","actor,action,b,ownsPresentation,ownsSession");
 const scope=new Function("safe",js+";return scopeAllows")((s,n)=>typeof s==="string"?s.trim().slice(0,n):"");
 test(file+" independent creator access",async()=>{
  const own=async id=>id==="mine";
  const creator={id:"creator",admin:false},admin={id:"platform-admin",admin:true};
  const presentation=["set_reveal_defaults","upload_question_image","add_question","list_questions","update_question","reorder_questions","presentation_workspace","new_session","session_analytics","rename_presentation","delete_presentation"];
  const session=["review_results","reset_session_votes","reactivate_session","control","before_after","present","timer_start","timer_reset","qna_presenter_list","qna_toggle","qna_moderate","rename_session","delete_session"];
  for(const [key,actions] of [["presentation_id",presentation],["session_id",session]])for(const action of actions){
   assert.equal(await scope(creator,action,{[key]:"mine"},own,own),true,action);
   assert.equal(await scope(creator,action,{[key]:"other"},own,own),false,action);
   assert.equal(await scope(null,action,{[key]:"mine"},own,own),false,action);
   assert.equal(await scope(admin,action,{[key]:"other"},own,own),false,action+" (no admin bypass)");
   assert.equal(await scope(admin,action,{[key]:"mine"},own,own),true,action);
  }
  for(const action of ["create","list","list_sessions"]){
   assert.equal(await scope(creator,action,{},own,own),true);
   assert.equal(await scope(null,action,{},own,own),false);
   assert.equal(await scope(admin,action,{},own,own),true);
  }
  assert.equal(await scope(creator,"unknown",{},own,own),false);
  assert.equal(await scope(admin,"unknown",{},own,own),false);
  assert.doesNotMatch(source,/actor\??\.admin|live_owner_accounts/);
  assert.match(source,/owner_user_id:\(await actorFor\(req\)\)!\.id/);
  assert.match(source,/query\.eq\("owner_user_id",actor\.id\)/);
  assert.match(source,/query\.eq\("live_presentations.owner_user_id",actor\.id\)/);
 });
}
