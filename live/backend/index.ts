import { createClient } from "npm:@supabase/supabase-js@2.57.0";
const url=Deno.env.get("SUPABASE_URL")!,key=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const db=createClient(url,key,{auth:{persistSession:false}});
const headers={"content-type":"application/json","access-control-allow-origin":"*","access-control-allow-headers":"content-type, authorization, apikey","access-control-allow-methods":"POST, OPTIONS","cache-control":"no-store"};
const reply=(v:unknown,status=200)=>new Response(JSON.stringify(v),{status,headers});
const random=(bytes=24)=>Array.from(crypto.getRandomValues(new Uint8Array(bytes))).map(x=>x.toString(16).padStart(2,"0")).join("");
const hash=async(v:string)=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(v)))).map(x=>x.toString(16).padStart(2,"0")).join("");
const safe=(s:unknown,n=500)=>typeof s==="string"?s.trim().slice(0,n):"";
// Hot path (live/backend/sql/live_hot_path.sql): one database round trip per audience action.
// If those SQL functions are not installed, PostgREST answers PGRST202 and this isolate
// permanently falls back to the legacy multi-query path, so deploy order cannot break voting.
let hotPath=true;
const rpcMissing=(e:any)=>e?.code==="PGRST202"||e?.code==="42883";
// Per-isolate public session snapshot (same fields any holder of the join code may read).
// It only lets an audience poll that already knows the current revision skip the database.
const VIEW_TTL_MS=1000,VIEW_CACHE_MAX=200;
const viewCache=new Map<string,{at:number,session:any}>();
const rememberView=(code:string,session:any)=>{if(viewCache.size>=VIEW_CACHE_MAX&&!viewCache.has(code))viewCache.clear();viewCache.set(code,{at:Date.now(),session})};
async function tally(sessionId:string,questionId:string){
 if(hotPath){const {data,error}=await db.rpc("live_vote_aggregate",{p_session_id:sessionId,p_question_id:questionId});if(!error&&data)return {aggregate:data.aggregate||[],count:Number(data.count)||0};if(error&&!rpcMissing(error))throw error;hotPath=false}
 const map=new Map<string,number>();let count=0;
 for(let offset=0;offset<60000;offset+=1000){const {data:v,error}=await db.from("live_votes").select("answer").eq("session_id",sessionId).eq("question_id",questionId).order("id").range(offset,offset+999);if(error)throw error;for(const x of v||[]){count++;map.set(x.answer,(map.get(x.answer)||0)+1)}if(!v||v.length<1000)break;}
 return {aggregate:[...map].map(([answer,votes])=>({answer,votes})),count};
}
// All accounts have the same content permissions; no administrator bypass.
async function currentActor(req:Request){
 const match=/^Bearer\s+(.+)$/i.exec(req.headers.get("authorization")||"");
 if(!match)return null;
 const {data,error}=await db.auth.getUser(match[1]);
 if(error||!data.user||data.user.is_anonymous)return null;
 return {id:data.user.id};
}
async function scopeAllows(actor:any,action:string,b:any,ownsPresentation:(id:string)=>Promise<boolean>,ownsSession:(id:string)=>Promise<boolean>){
 if(!actor)return false;
 if(["create","list","list_sessions"].includes(action))return true;
 if(["rename_presentation","delete_presentation"].includes(action))return ownsPresentation(safe(b.presentation_id||b.session_id,40));
 if(["rename_session","delete_session"].includes(action))return ownsSession(safe(b.presentation_id||b.session_id,40));
 if(["set_reveal_defaults","upload_question_image","add_question","list_questions","update_question","reorder_questions","presentation_workspace","new_session","session_analytics"].includes(action))return ownsPresentation(safe(b.presentation_id,40));
 if(["review_results","reset_session_votes","reactivate_session","control","before_after","present","timer_start","timer_reset","qna_presenter_list","qna_toggle","qna_moderate"].includes(action))return ownsSession(safe(b.session_id,40));
 return false;
}
const validResourceId=(id:string)=>/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
async function ownsPresentation(actor:any,id:string){
 if(!actor||!validResourceId(id))return false;
 const {data,error}=await db.from("live_presentations").select("id").eq("id",id).eq("owner_user_id",actor.id).maybeSingle();
 return !error&&!!data;
}
async function ownsSession(actor:any,id:string){
 if(!actor||!validResourceId(id))return false;
 const {data,error}=await db.from("live_sessions").select("presentation_id").eq("id",id).maybeSingle();
 return !error&&!!data&&await ownsPresentation(actor,data.presentation_id);
}
const validMediaPath=(path:string,pid:string)=>validResourceId(pid)&&path.startsWith("questions/"+pid+"/")&&/^[a-f0-9]{32}\.(png|jpg|webp)$/.test(path.slice(("questions/"+pid+"/").length));
async function sessionByToken(id:string,token:string){if(!/^[a-f0-9]{48}$/.test(token))return null;const {data}=await db.from("live_sessions").select("*").eq("id",id).eq("presenter_token_hash",await hash(token)).maybeSingle();return data}
async function state(s:any,results=false){const [{data:q},t]=await Promise.all([db.from("live_questions").select("id,prompt,kind,options,position,correct_answer,answer_justification,answer_effect").eq("presentation_id",s.presentation_id).order("position"),results&&s.active_question_id?tally(s.id,s.active_question_id):Promise.resolve({aggregate:[] as any[],count:0})]);return {session:{id:s.id,code:s.join_code,state:s.state,active_question_id:s.active_question_id,show_results:s.show_results,reveal_correct_answer:s.reveal_correct_answer,revision:s.revision},questions:q||[],aggregate:t.aggregate,count:t.count}}
Deno.serve(async(req)=>{
 if(req.method==="OPTIONS")return new Response(null,{headers});
 if(req.method!=="POST")return reply({error:"Method not allowed"},405);
 try{
   const b=await req.json();const action=safe(b.action,40);const k=safe(b.key,128);
   let actorPromise:ReturnType<typeof currentActor>|undefined;
   const actorFor=(request:Request)=>actorPromise??=currentActor(request);
   const owner=async(request:Request)=>{const actor=await actorFor(request);return scopeAllows(actor,action,b,id=>ownsPresentation(actor,id),id=>ownsSession(actor,id))};
   if(action==="owner_status"){const actor=await actorFor(req);return reply({owner:!!actor,role:actor?"creator":null,reason:actor?"authorized":"login_token_invalid"});}
  if(action==="create"){
   if(!(await owner(req)))return reply({error:"Owner authorization required"},403);
   
   const title=safe(b.title,180);if(!title)return reply({error:"Title required"},400);
   const token=random();const {data,error}=await db.from("live_presentations").insert({title,locale:b.locale==="ar"?"ar":"en",owner_token_hash:await hash(token),owner_user_id:(await actorFor(req))!.id}).select("id,title,locale").single();
   return error?reply({error:"Could not create presentation"},500):reply({presentation:data});
  }
  if(action==="list"){
   if(!(await owner(req)))return reply({error:"Owner authorization required"},403);
    const actor=(await actorFor(req))!;
    const query=db.from("live_presentations").select("id,title,locale,created_at");
    const {data,error}=await query.eq("owner_user_id",actor.id).order("created_at",{ascending:false}).limit(100);
   if(error)return reply({error:"Could not list presentations"},500);
   return reply({presentations:data||[]});
  }
  if(action==="review_results"){
   if(!(await owner(req)))return reply({error:"Owner authorization required"},403);
   const id=safe(b.session_id,40);
   const {data:s}=await db.from("live_sessions").select("id,presentation_id,join_code").eq("id",id).maybeSingle();
   if(!s)return reply({error:"Session not found"},404);
   const {data:questions,error:qe}=await db.from("live_questions").select("id,prompt,kind,options,position").eq("presentation_id",s.presentation_id).order("position");
   if(qe)return reply({error:"Could not load questions"},500);
   const {data:votes,error:ve}=await db.from("live_votes").select("question_id,answer").eq("session_id",id).limit(10000);
   if(ve)return reply({error:"Could not load votes"},500);
   const summary=(questions||[]).map(q=>{const rows=(votes||[]).filter(v=>v.question_id===q.id);const counts=new Map<string,number>();for(const v of rows)counts.set(v.answer,(counts.get(v.answer)||0)+1);const labels=q.kind==="choice"?(q.options||[]):q.kind==="rating"?["1","2","3","4","5"]:[...counts.keys()];return {id:q.id,prompt:q.prompt,position:q.position,kind:q.kind,total:rows.length,answers:labels.map((label:string)=>({label,votes:counts.get(label)||0}))}});
   return reply({code:s.join_code,questions:summary});
  }
  if(["rename_presentation","delete_presentation","rename_session","delete_session"].includes(action)){
   if(!(await owner(req)))return reply({error:"Owner authorization required"},403);
   const id=safe(b.presentation_id||b.session_id,40);
   if(!/^[a-f0-9-]{36}$/.test(id))return reply({error:"Invalid ID"},400);
   if(action==="rename_presentation"){
    const title=safe(b.title,140);
    if(!title)return reply({error:"Presentation title is required"},400);
    if(b.locale!==undefined&&!["en","ar"].includes(b.locale))return reply({error:"Invalid project language"},400);
    const {data,error}=await db.from("live_presentations").update({title,...(b.locale===undefined?{}:{locale:b.locale})}).eq("id",id).select("id,title,locale").maybeSingle();
    return error||!data?reply({error:"Could not rename presentation"},400):reply({presentation:data});
   }
   if(action==="rename_session"){
    const label=safe(b.label,100);
    if(!label)return reply({error:"Session name is required"},400);
    const {data,error}=await db.from("live_sessions").update({label}).eq("id",id).select("id,label").maybeSingle();
    return error||!data?reply({error:"Could not rename session"},400):reply({session:data});
   }
   if(action==="delete_session"){
    const {data,error}=await db.from("live_sessions").delete().eq("id",id).select("id").maybeSingle();
    return error||!data?reply({error:"Could not delete session"},400):reply({deleted:true});
   }
   const {data,error}=await db.from("live_presentations").delete().eq("id",id).select("id").maybeSingle();
   return error||!data?reply({error:"Could not delete presentation"},400):reply({deleted:true});
  }
  if(action==="list_sessions"){
   if(!(await owner(req)))return reply({error:"Owner authorization required"},403);
    const actor=(await actorFor(req))!;
    const fields="id,join_code,state,presentation_id,created_at,label";
    const query=db.from("live_sessions").select(fields+",live_presentations!inner(owner_user_id)");
    const {data,error}=await query.eq("live_presentations.owner_user_id",actor.id).order("created_at",{ascending:false}).limit(100);
   return error?reply({error:"Could not list sessions"},500):reply({sessions:(data||[]).map(({live_presentations,...session}:any)=>session)});
  }
  if(action==="add_question"){
   if(!(await owner(req)))return reply({error:"Owner authorization required"},403);
   
   const pid=safe(b.presentation_id,40),prompt=safe(b.prompt,6000),kind=["choice","rating","text"].includes(b.kind)?b.kind:"choice";
   const options=kind==="choice"&&Array.isArray(b.options)?b.options.slice(0,8).map((x:any)=>safe(x,120)).filter(Boolean):[];
   if(!prompt||(kind==="choice"&&options.length<2))return reply({error:"Question or options invalid"},400);
   const {data:existing}=await db.from("live_questions").select("position").eq("presentation_id",pid).order("position",{ascending:false}).limit(1);
   const {data,error}=await db.from("live_questions").insert({presentation_id:pid,prompt,kind,options,position:(existing?.[0]?.position??-1)+1}).select("id").single();
   return error?reply({error:"Cannot add question"},400):reply({question:data});
  }
  if(action==="list_questions"){
   if(!(await owner(req)))return reply({error:"Owner authorization required"},403);
   const pid=safe(b.presentation_id,40);
   const {data,error}=await db.from("live_questions").select("id,prompt,kind,options,position,correct_answer,answer_justification,answer_effect").eq("presentation_id",pid).order("position");
   return error?reply({error:"Cannot list questions"},400):reply({questions:data||[]});
  }
  if(action==="update_question"){
   if(!(await owner(req)))return reply({error:"Owner authorization required"},403);
   const id=safe(b.question_id,40),pid=safe(b.presentation_id,40),prompt=safe(b.prompt,6000);
   if(!prompt)return reply({error:"Question cannot be empty"},400);
   const {data:old}=await db.from("live_questions").select("id,kind,options,correct_answer").eq("id",id).eq("presentation_id",pid).maybeSingle();
   if(!old)return reply({error:"Question not found"},404);
   const patch:any={prompt};
   const kind=b.kind===undefined?old.kind:b.kind;
   if(!["choice","ranking","rating","text"].includes(kind))return reply({error:"Invalid question type"},400);
   const priorOptions=Array.isArray(old.options)?old.options:[];
   const rawOptions=b.options===undefined?priorOptions:b.options;
   if(!Array.isArray(rawOptions))return reply({error:"Invalid options"},400);
   const options=["choice","ranking"].includes(kind)?rawOptions.map((x:any)=>safe(x,400)).filter(Boolean):kind==="text"&&rawOptions.length===1&&rawOptions[0]==="__wordcloud__"?["__wordcloud__"]:[];
   if(["choice","ranking"].includes(kind)&&(options.length<2||options.length>8||new Set(options).size!==options.length))return reply({error:"At least two and at most eight distinct options required"},400);
   const formatChanged=kind!==old.kind||JSON.stringify(options)!==JSON.stringify(priorOptions);
   if(formatChanged){
    const checks=[db.from("live_votes").select("id",{count:"exact",head:true}).eq("question_id",id),db.from("live_sessions").select("id",{count:"exact",head:true}).eq("active_question_id",id),db.from("live_sessions").select("id",{count:"exact",head:true}).eq("presentation_id",pid).eq("state","open")];
    const results=await Promise.all(checks);
    if(results.some(r=>r.error))return reply({error:"Cannot check existing votes"},500);
    if(results.some(r=>(r.count||0)>0))return reply({error:"Question format cannot change after voting or while in use"},409);
   }
   if(b.kind!==undefined||formatChanged)patch.kind=kind;
   if(b.options!==undefined||formatChanged)patch.options=options;
   const answer=kind==="choice"?(b.correct_answer===undefined?(old.kind==="choice"?old.correct_answer||"":""):safe(b.correct_answer,400)):"";
   if(answer&&!options.includes(answer))return reply({error:"Correct answer must match an option"},400);
   if(b.correct_answer!==undefined||formatChanged)patch.correct_answer=answer||null;
   if(b.answer_justification!==undefined)patch.answer_justification=safe(b.answer_justification,6000);
   if(b.answer_effect!==undefined)patch.answer_effect=safe(b.answer_effect,6000);
   const {data,error}=await db.from("live_questions").update(patch).eq("id",id).eq("presentation_id",pid).eq("kind",old.kind).eq("options",JSON.stringify(priorOptions)).select("id").maybeSingle();
   return error?reply({error:"Cannot update question"},400):!data?reply({error:"Question not found"},404):reply({question:data});
  }
  if(action==="reorder_questions"){
   if(!(await owner(req)))return reply({error:"Owner authorization required"},403);
   const pid=safe(b.presentation_id,40),ids=b.question_ids;
   if(!Array.isArray(ids)||ids.length<1||ids.length>100||ids.some((x:any)=>typeof x!=="string")||new Set(ids).size!==ids.length)return reply({error:"Invalid question order"},400);
   // One database transaction: either all question positions change or none do.
   const {error}=await db.rpc("live_reorder_questions",{p_presentation_id:pid,p_ids:ids});
   if(error)return reply({error:"Question list has changed or reorder failed. Refresh and retry."},409);
   return reply({reordered:true});
  }
  if(action==="presentation_workspace"){
   if(!(await owner(req)))return reply({error:"Owner authorization required"},403);
   const pid=safe(b.presentation_id,40);
   const {data:p}=await db.from("live_presentations").select("id,title,locale").eq("id",pid).maybeSingle();
   if(!p)return reply({error:"Presentation not found"},404);
   const {data:sessions,error}=await db.from("live_sessions").select("id,join_code,state,created_at,active_question_id,show_results,label").eq("presentation_id",pid).order("created_at",{ascending:false}).limit(50);
   if(error)return reply({error:"Could not load sessions"},500);
   const [sessionCount,voteCount]=await Promise.all([
    db.from("live_sessions").select("id",{count:"exact",head:true}).eq("presentation_id",pid),
    db.from("live_votes").select("id,live_sessions!inner(presentation_id)",{count:"exact",head:true}).eq("live_sessions.presentation_id",pid)
   ]);
   const totalVotes=voteCount.error?null:(voteCount.count||0);
   return reply({presentation:p,sessions:sessions||[],total_sessions:sessionCount.error?null:sessionCount.count,total_votes:totalVotes});
  }
  if(action==="track_interaction"){
   const code=safe(b.code,20).toUpperCase(),token=safe(b.participant_token,128),event=safe(b.event_type,30),qid=safe(b.question_id,40);
   if(!["question_view","answer_click"].includes(event)||!/^[a-f0-9]{48}$/.test(token))return reply({error:"Invalid interaction"},400);
   if(hotPath&&/^[a-f0-9-]{36}$/.test(qid)){
    const {data:outcome,error}=await db.rpc("live_track_interaction",{p_code:code,p_token_hash:await hash(token),p_question_id:qid,p_event_type:event});
    if(!error)return outcome==="invalid_participant"?reply({error:"Invalid participant"},403):reply({accepted:outcome==="accepted"});
    if(!rpcMissing(error))return reply({accepted:false});
    hotPath=false;
   }
   const {data:s}=await db.from("live_sessions").select("id,active_question_id,state").eq("join_code",code).maybeSingle();
   if(!s||s.state==="ended"||s.active_question_id!==qid)return reply({accepted:false});
   const {data:p}=await db.from("live_participants").select("id").eq("session_id",s.id).eq("token_hash",await hash(token)).maybeSingle();
   if(!p)return reply({error:"Invalid participant"},403);
   const {count}=await db.from("live_interaction_events").select("id",{count:"exact",head:true}).eq("participant_id",p.id).eq("question_id",qid).eq("event_type",event);
   if((count||0)>=8)return reply({accepted:false});
   const {error}=await db.from("live_interaction_events").insert({session_id:s.id,question_id:qid,participant_id:p.id,event_type:event});
   return error?reply({accepted:false}):reply({accepted:true});
  }
  if(action==="session_analytics"){
   if(!(await owner(req)))return reply({error:"Owner authorization required"},403);
   const pid=safe(b.presentation_id,40),sid=safe(b.session_id,40);
   const {data:s}=await db.from("live_sessions").select("id,join_code,presentation_id,state,created_at").eq("id",sid).eq("presentation_id",pid).maybeSingle();
   if(!s)return reply({error:"Session not found"},404);
   const {data:questions}=await db.from("live_questions").select("id,prompt,position,kind,options,correct_answer").eq("presentation_id",pid).order("position");
   const counts=new Map<string,Map<string,number>>(),voters=new Map<string,Set<string>>();let total=0,correctVotes=0,gradedVotes=0;
   for(let offset=0;offset<100000;offset+=1000){
    const {data:v,error}=await db.from("live_votes").select("question_id,answer,participant_id,created_at").eq("session_id",sid).order("id").range(offset,offset+999);
    if(error)return reply({error:"Could not load votes"},500);
    for(const row of v||[]){
     total++;if(!counts.has(row.question_id))counts.set(row.question_id,new Map());const m=counts.get(row.question_id)!;m.set(row.answer,(m.get(row.answer)||0)+1);
     if(!voters.has(row.question_id))voters.set(row.question_id,new Set());if(row.participant_id)voters.get(row.question_id)!.add(row.participant_id);
    }
    if(!v||v.length<1000)break;
   }
   const {count:participants}=await db.from("live_participants").select("id",{count:"exact",head:true}).eq("session_id",sid);
   const events:any[]=[];
   for(let offset=0;offset<50000;offset+=1000){
    const {data:batch,error}=await db.from("live_interaction_events").select("event_type,question_id,participant_id,created_at").eq("session_id",sid).order("id").range(offset,offset+999);
    if(error)break;
    events.push(...(batch||[]));if(!batch||batch.length<1000)break;
   }
   const views=events.filter(e=>e.event_type==="question_view"),clicks=events.filter(e=>e.event_type==="answer_click");
   const uniqueViews=new Set(views.map(e=>e.participant_id+":"+e.question_id));
   const times:number[]=[];const firstView=new Map<string,number>();
   for(const e of views){const key=e.participant_id+":"+e.question_id,ms=Date.parse(e.created_at);if(!firstView.has(key)||ms<firstView.get(key)!)firstView.set(key,ms);}
   // Only count timing for future votes with a recorded question view.
   for(let offset=0;offset<100000;offset+=1000){
    const {data:v,error}=await db.from("live_votes").select("question_id,participant_id,created_at").eq("session_id",sid).order("id").range(offset,offset+999);
    if(error)break;
    for(const row of v||[]){const key=row.participant_id+":"+row.question_id,view=firstView.get(key),duration=view===undefined?NaN:(Date.parse(row.created_at)-view)/1000;if(Number.isFinite(duration)&&duration>=0&&duration<=3600)times.push(duration);}
    if(!v||v.length<1000)break;
   }
   const rows=(questions||[]).map((q:any)=>{
    const m=counts.get(q.id)||new Map<string,number>(),n=[...m.values()].reduce((a:number,b:number)=>a+b,0);
    const answer=typeof q.correct_answer==="string"?q.correct_answer:"",hasKey=!!answer&&q.kind==="choice"&&(q.options||[]).includes(answer);
    const right=hasKey?(m.get(answer)||0):null;if(hasKey){correctVotes+=right!;gradedVotes+=n;}
    return {id:q.id,position:q.position,prompt:q.prompt,kind:q.kind,total:n,respondents:voters.get(q.id)?.size||0,correct_votes:right,accuracy:hasKey&&n>0?Math.round(100*right!/n):null,answers:(q.kind==="choice"?q.options:q.kind==="rating"?["1","2","3","4","5"]:[...m.keys()]).map((label:string)=>({label,votes:m.get(label)||0}))};
   });
   return reply({session:s,participants:participants||0,total_votes:total,graded_votes:gradedVotes,correct_votes:correctVotes,overall_accuracy:gradedVotes?Math.round(100*correctVotes/gradedVotes):null,question_views:views.length,unique_question_views:uniqueViews.size,answer_clicks:clicks.length,average_response_seconds:times.length?Math.round(times.reduce((a,b)=>a+b,0)/times.length*10)/10:null,timed_responses:times.length,tracking_started:true,questions:rows});
  }
  if(action==="reset_session_votes"){
   const id=safe(b.session_id,40),key=safe(b.key,128);
   if(!(await owner(req)))return reply({error:"Owner authorization required"},403);
   // RPC owns a transaction and locks the session before deleting any rows.
   const {data:rows,error}=await db.rpc("live_reset_session",{p_session_id:id});
   if(error)return reply({error:"Reset failed; no partial reset was committed."},409);
   const updated=rows?.[0];
   if(!updated)return reply({error:"Session not found"},404);
   viewCache.clear();
   return reply({reset:true,session:updated});
  }
  if(action==="new_session"){
   if(!(await owner(req)))return reply({error:"Owner authorization required"},403);
   
   const pid=safe(b.presentation_id,40);const token=random(),label=safe(b.label,100)||null;
   for(let i=0;i<4;i++){const code=random(5).toUpperCase();const {data,error}=await db.from("live_sessions").insert({presentation_id:pid,join_code:code,presenter_token_hash:await hash(token),label}).select("id,join_code").single();if(!error)return reply({session:data,presenter_token:token});}
   return reply({error:"Cannot start session"},400);
  }
  if(action==="reactivate_session"){
   const id=safe(b.session_id,40),token=safe(b.presenter_token,128),key=safe(b.key,128);
   // Require owner login or the private presenter token.
   const presenterSession=await sessionByToken(id,token);
   if(!presenterSession&&!(await owner(req)))return reply({error:"Presenter authorization required"},403);
   const authorized=presenterSession||((await db.from("live_sessions").select("*").eq("id",id).maybeSingle()).data);
   if(!authorized)return reply({error:"Session not found"},404);
   if(authorized.state!=="ended")return reply({error:"Only ended sessions can be reactivated"},409);
   const {data,error}=await db.from("live_sessions").update({state:"open",show_results:false,reveal_correct_answer:false,revision:authorized.revision+1}).eq("id",id).eq("revision",authorized.revision).eq("state","ended").select("*").maybeSingle();
   if(error||!data)return reply({error:"Concurrent update; refresh and retry"},409);
   viewCache.delete(data.join_code);
   return reply(await state(data,true));
  }
  if(action==="control"){
   const id=safe(b.session_id,40),token=safe(b.presenter_token,128);
   const tokenSession=await sessionByToken(id,token);
   if(!tokenSession&&!(await owner(req)))return reply({error:"Presenter authorization required"},403);
   // The token lookup already returned the current row; the revision guard below still rejects stale writes.
   const s=tokenSession||(await db.from("live_sessions").select("*").eq("id",id).maybeSingle()).data;if(!s)return reply({error:"Not found"},404);
   const next=safe(b.state,20);if(!["waiting","open","closed","ended"].includes(next))return reply({error:"Invalid state"},400);
   let active=s.active_question_id;if(b.question_id){const {data:q}=await db.from("live_questions").select("id").eq("id",b.question_id).eq("presentation_id",s.presentation_id).maybeSingle();if(!q)return reply({error:"Invalid question"},400);active=q.id;}
   let visibility={...(s.question_results_visibility||{})};if(b.results_action==="show")visibility={__default:true};else if(b.results_action==="hide")visibility={__default:false};else if(Object.keys(visibility).length===0)visibility={__default:!!s.show_results};const visible=visibility[active]===undefined?visibility.__default===true:visibility[active]===true;
   const answerRevealed=b.answer_action==="show"?true:b.answer_action==="hide"?false:(active===s.active_question_id?!!s.reveal_correct_answer:false);
   if(active!==s.active_question_id){visibility={__default:false};}
   const effectiveVisible=active!==s.active_question_id?false:(b.answer_action==="show"?true:b.answer_action==="hide"?false:visible);
   const {data,error}=await db.from("live_sessions").update({state:next,active_question_id:active,show_results:effectiveVisible,reveal_correct_answer:answerRevealed,question_results_visibility:visibility,revision:s.revision+1}).eq("id",id).eq("revision",s.revision).select("*").maybeSingle();
   if(error||!data)return reply({error:"Concurrent update; retry after refresh"},409);
   viewCache.delete(data.join_code);
   return reply(await state(data,true));
  }
  if(action==="present"){
   const id=safe(b.session_id,40),token=safe(b.presenter_token,128);
   const s=await sessionByToken(id,token);
   if(!s&&!(await owner(req)))return reply({error:"Presenter authorization required"},403);
   const {data:current}=s?{data:s}:await db.from("live_sessions").select("*").eq("id",id).maybeSingle();
   return current?reply(await state(current,true)):reply({error:"Not found"},404);
  }
  if(action==="view"||action==="join"){
   const code=safe(b.code,20).toUpperCase();
   if(action==="view"){
   const token=safe(b.participant_token,128);
   const tokenHash=/^[a-f0-9]{48}$/.test(token)?await hash(token):null;
   if(hotPath){
    // A client that already rendered revision N may skip the database while N is still current.
    // Only the public session snapshot is returned; clients periodically send a full poll.
    const known=Number.isSafeInteger(b.rev)?b.rev:null,cached=viewCache.get(code);
    if(known!==null&&cached&&Date.now()-cached.at<VIEW_TTL_MS&&cached.session.revision===known)return reply({unchanged:true,session:cached.session});
    const {data:snapshot,error}=await db.rpc("live_audience_view",{p_code:code,p_token_hash:tokenHash});
    if(!error){
     if(!snapshot){viewCache.delete(code);return reply({error:"Session not found"},404)}
     rememberView(code,snapshot.session);
     return reply({session:snapshot.session,voted:!!snapshot.voted,participant_valid:!!snapshot.participant_valid,questions:snapshot.questions||[],aggregate:[],count:null});
    }
    if(!rpcMissing(error))return reply({error:"Could not load session"},500);
    hotPath=false;
   }
   const {data:s}=await db.from("live_sessions").select("*").eq("join_code",code).maybeSingle();
   if(!s)return reply({error:"Session not found"},404);
   let voted=false,participant_valid=false;
   if(tokenHash){
    const {data:p}=await db.from("live_participants").select("id").eq("session_id",s.id).eq("token_hash",tokenHash).maybeSingle();
    participant_valid=!!p;
    if(p&&s.active_question_id){const {data:vote}=await db.from("live_votes").select("id").eq("session_id",s.id).eq("question_id",s.active_question_id).eq("participant_id",p.id).limit(1).maybeSingle();voted=!!vote;}
   }
   const snapshot=await state(s,false);
   const questions=snapshot.questions.filter((q:any)=>q.id===s.active_question_id).map((q:any)=>{
    if(s.reveal_correct_answer)return q;
    const {correct_answer,answer_justification,answer_effect,...safeQuestion}=q;
    return safeQuestion;
   });
   return reply({session:snapshot.session,voted,participant_valid,questions,aggregate:[],count:null});
   }
   // One round trip: the database locks the session row, rejects unknown/ended sessions
   // and checks capacity in the same transaction as the insert.
   const token=random();
   const {data:registered,error}=await db.rpc("live_register_participant",{p_code:code,p_token_hash:await hash(token)});
   if(error?.message?.includes("capacity"))return reply({error:"Session capacity reached"},429);
   if(error?.message?.includes("ended"))return reply({error:"Session ended"},409);
   if(error?.message?.includes("not found"))return reply({error:"Session not found"},404);
   if(error)return reply({error:"Cannot join"},500);
   return reply({participant_token:token,session_id:registered});
  }
  if(action==="vote"){
   const code=safe(b.code,20).toUpperCase();const token=safe(b.participant_token,128);
   if(!/^[a-f0-9]{48}$/.test(token))return reply({error:"Invalid participant"},403);
   if(hotPath){
    const {data:outcome,error}=await db.rpc("live_cast_vote",{p_code:code,p_token_hash:await hash(token),p_answer:safe(b.answer,400)});
    if(!error){
     if(outcome==="accepted")return reply({accepted:true});
     if(outcome==="duplicate")return reply({accepted:true,duplicate:true});
     if(outcome==="closed")return reply({error:"Voting closed"},409);
     if(outcome==="invalid_participant")return reply({error:"Invalid participant"},403);
     if(outcome==="question_missing")return reply({error:"Question missing"},404);
     if(outcome==="invalid_answer")return reply({error:"Invalid answer"},400);
     return reply({error:"Vote not accepted"},409);
    }
    if(!rpcMissing(error))return reply({error:"Vote not accepted"},409);
    hotPath=false;
   }
   const {data:s}=await db.from("live_sessions").select("*").eq("join_code",code).maybeSingle();
   if(!s||s.state!=="open"||!s.active_question_id)return reply({error:"Voting closed"},409);
   const {data:p}=await db.from("live_participants").select("id").eq("session_id",s.id).eq("token_hash",await hash(token)).maybeSingle();if(!p)return reply({error:"Invalid participant"},403);
   const {data:q}=await db.from("live_questions").select("*").eq("id",s.active_question_id).single();if(!q)return reply({error:"Question missing"},404);
   const answer=safe(b.answer,400);
   if(!answer||q.kind==="choice"&&!(q.options||[]).includes(answer)||q.kind==="rating"&&!["1","2","3","4","5"].includes(answer))return reply({error:"Invalid answer"},400);
   const {error}=await db.from("live_votes").insert({session_id:s.id,question_id:q.id,participant_id:p.id,answer});
   if(error?.code==="23505")return reply({accepted:true,duplicate:true});
   if(error)return reply({error:"Vote not accepted"},409);
   return reply({accepted:true});
  }
  return reply({error:"Unknown action"},400);
 }catch(_){return reply({error:"Invalid request"},400)}
});