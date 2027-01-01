import {createAuthClient} from '/assets/js/assessment-auth-client.js'
import {icon} from './icons.mjs'
import {checkedURL, transfer} from './transfer.mjs?v=sessions15'

const lang=document.documentElement.lang
const t=(a,e)=>lang==='ar'?a:e
const admin=document.body.dataset.view==='admin'
const header=document.getElementById('course-header'), root=document.getElementById('main')
const dialog=document.getElementById('media'), notice=document.getElementById('notice')
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const cfg=window.TAMAYUZ_AUTH_CONFIG
const endpoint=new URL('cphq-lms',cfg.publicConfigEndpoint).href
const params=new URLSearchParams(location.search)
const requestedLesson=params.get('lesson')
const requestedSession=params.get('session')
const requestedModule=params.get('module')
const accountNext=encodeURIComponent(location.pathname+'?lang='+lang+
  (admin && /^[1-7](?:\.[A-Z])?\.[1-9]\d?(?:\.[a-z])?$/.test(requestedSession||'')?'&session='+requestedSession:
  !admin && /^(i[a-z0-9]{32}|resources|practice(?:-[1-7]-[1-9][0-9]?)?|dialogue)$/.test(requestedLesson||'')?'&lesson='+requestedLesson:
  !admin && /^[1-7]$/.test(requestedModule||'')?'&module='+requestedModule:''))
let client, identity, epoch=0, unmount, timer, busy=false, playing=0
const messages={
 sign_in:t('هذه الدورة خاصة. سجّل الدخول بحساب تميّز المصرّح له لفتحها.','This course is private. Sign in with the authorized Tamayuz account to open it.'),
 owner_only:t('هذه الدورة متاحة للمالك فقط. لا يملك حسابك الحالي صلاحية الوصول إليها.','This course is private to its owner. Your current account does not have access.'),
 conflict:t('تغيّر الكورس في نافذة أخرى. حدّث البيانات قبل إعادة المحاولة.','The course changed elsewhere. Reload it before trying again.'),
 occupied:t('تحتوي الخانة على ملف. أزل الملف أولًا.','Remove the attached file before deleting its slot.'),
 draft_exists:t('هناك مسوّدة لهذه الخانة. راجعها أولًا.','This slot already has a draft. Review it first.'),
 file_size:t('اختر ملفًا غير فارغ لا يتجاوز 50 ميغابايت.','Choose a nonempty file up to 50 MB.'),
 file_type:t('تعذّر التحقق من صيغة الملف. راجع الملف وحاول مجددًا.','Could not verify this file. Check its format and try again.'),
 not_available:t('لم تعد المادة متاحة. حدّث القائمة.','This material is no longer available. Refresh the list.'),
 upload:t('لم يكتمل الرفع. تحقّق من الاتصال ومساحة التخزين وأعد المحاولة.','Upload interrupted. Check your connection and storage, then retry.'),
 unavailable:t('تعذّر الاتصال بالكورس. أعد المحاولة.','The course is unavailable. Please try again.')
}
document.querySelector('.skip').textContent=t('تجاوز إلى المحتوى','Skip to content')
document.title=(admin?t('إدارة كورس CPHQ','CPHQ course editor'):t('كورس CPHQ','CPHQ course'))+' | Tamayuz 10X'
function notify(msg){
 clearTimeout(timer)
 notice.textContent=msg;notice.classList.add('show')
 timer=setTimeout(()=>{notice.classList.remove('show');notice.textContent=''},4800)
}
function showHeader(owner=false){
 const switcher=owner?'<nav class="switch" aria-label="'+t('عرض الكورس','Course views')+'">'+
   [['cphq-course-admin','admin',t('إدارة الكورس','Course admin')],['cphq-course','cap',t('واجهة المتعلّم','Learner view')]].map(([slug,i,txt],n)=>
    '<a href="/'+slug+'.html?lang='+lang+'" aria-current="'+(admin===(n===0)?'page':'false')+'">'+icon(i)+txt+'</a>').join('')+'</nav>':''
 header.innerHTML='<a href="/cphq-course.html?lang='+lang+'" aria-label="Tamayuz 10X · CPHQ" class="brand" dir="ltr"><img src="/assets/cphq-lms/studio.svg?v=owner3" alt="" width="43" height="43"><div>Tamayuz <strong>10X</strong><small>'+ (admin?'LMS STUDIO':'CPHQ')+'</small></div></a>'+
   switcher+'<div class="utils"><a href="?lang='+t('en','ar')+'" class="language">'+icon('language')+t('English','العربية')+'</a>'+
   (identity?'<button id="logout" class="link">'+t('خروج','Sign out')+'</button>':'')+'</div>'
}
function reset(){
 epoch++;busy=false
 unmount?.();unmount=null
 endMedia()
 if(dialog?.open)dialog.close()
 root.replaceChildren()
 clearTimeout(timer);notice.classList.remove('show');notice.textContent=''
}
function gate(code){
 document.title=(admin?t('إدارة كورس CPHQ','CPHQ course editor'):t('كورس CPHQ','CPHQ course'))+' | Tamayuz 10X'
 if(code==='sign_in')identity=null
 reset();showHeader()
 const login=code==='sign_in',denied=code==='owner_only'
 root.innerHTML='<section class="panel blank gate">'+icon(admin?'admin':'cap')+'<h1 dir="ltr">CPHQ</h1><p role="status">'+(messages[code]||messages.unavailable)+'</p><div class="actions">'+
   (login?'<a class="primary" href="'+cfg.loginPath+'?lang='+lang+'&amp;next='+accountNext+'">'+t('تسجيل الدخول','Sign in')+'</a>':denied?
   '<a class="primary" href="/account/?lang='+lang+'">'+t('حسابي','My account')+'</a>':
   '<button class="primary" id="retry">'+t('إعادة المحاولة','Try again')+'</button>')+'</div></section>'
 root.querySelector('#retry')?.addEventListener('click',()=>location.reload())
}
async function call(action,params={},generation=epoch){
 const {data,error}=await client.auth.getSession()
 if(generation!==epoch)throw new Error(messages.sign_in)
 const session=data?.session
 if(error||!session?.access_token||session.user?.id!==identity){
   gate('sign_in')
   throw new Error(messages.sign_in)
 }
 const res=await fetch(endpoint,{method:'POST',mode:'cors',credentials:'omit',cache:'no-store',redirect:'error',
  headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token},body:JSON.stringify({...params,action})}).catch(()=>null)
 if(!res)throw new Error(messages.unavailable)
 const body=await res.json().catch(()=>null)
 if(generation!==epoch)throw new Error(messages.sign_in)
 if(!res.ok||!body){
   const code=res.status===401?'sign_in':body?.error
   if(code==='sign_in'||code==='owner_only')gate(code)
   throw new Error(messages[code]||messages.unavailable)
 }
 return body
}
async function upload({itemId,title,file,version,signal,onProgress},generation){
 const mime=file.type||({pdf:'application/pdf',mp4:'video/mp4',webm:'video/webm'})[file.name.split('.').pop().toLowerCase()]
 const params={itemId,title,size:file.size,version,mime}
 const ticket=await call('prepare',params,generation)
 try{
   await transfer(ticket,file.type?file:file.slice(0,file.size,mime),signal,onProgress)
   signal.throwIfAborted()
 }catch{throw new Error(messages.upload)}
 onProgress(100)
 return call('complete',{...params,revisionId:ticket.revisionId},generation)
}
const resourceTypes={
  pdf:'application/pdf',csv:'text/csv',
  docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
}
async function uploadSupport({code,title,en,file,version,signal,onProgress},generation){
 const ext=file.name.split('.').pop().toLowerCase()
 if(!Object.hasOwn(resourceTypes,ext))throw new Error(messages.file_type)
 const mime=resourceTypes[ext]
 const params={code,title,en,size:file.size,version,mime}
 const ticket=await call('prepareSupport',params,generation)
 try{
   await transfer(ticket,file.slice(0,file.size,mime),signal,onProgress,true)
   signal.throwIfAborted()
 }catch{throw new Error(messages.upload)}
 onProgress(100)
 return call('completeSupport',{...params,id:ticket.id},generation)
}
async function downloadSupport(file,preview,generation){
 const {id,code,mime}=file
 const ext=Object.keys(resourceTypes).find(k=>resourceTypes[k]===mime)
 if(!ext)throw new Error(messages.file_type)
 const {url}=await call('downloadSupport',{id,code,draft:Boolean(admin&&preview&&!file.published)},generation)
 const response=await fetch(checkedURL(url,'get',true),{credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'})
 if(!response.ok)throw new Error(messages.not_available)
 const blob=await response.blob()
 if(generation!==epoch)throw new Error(messages.sign_in)
 if(blob.size!==file.size)throw new Error(messages.unavailable)
 const link=document.createElement('a')
 link.href=URL.createObjectURL(blob)
 link.download=(t(file.title,file.en||file.title).replace(/["*<>?\\/:|]/g,'-').replace(/\.(pdf|csv|docx|xlsx)$/i,'')||code)+'.'+ext
 document.body.append(link)
 link.click()
 link.remove()
 setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}
function endMedia(){
 playing++
 if(!dialog)return
 const video=dialog.querySelector('video')
 if(video){
   video.pause()
   video.removeAttribute('src');video.removeAttribute('poster')
   video.replaceChildren();video.load()
 }
 dialog.replaceChildren()
}
dialog?.addEventListener('close',()=>{if(!dialog.open)endMedia()})
async function media(params,generation){
 if(!params.draft){
   const next=new URL('/cphq-course.html',location.origin)
   next.searchParams.set('lang',lang)
   next.searchParams.set('lesson',params.itemId)
   location.assign(next.href)
   return
 }
 if(!admin||!dialog)return
 const play=++playing
 const data=await call('media',params,generation)
 if(play!==playing)return
 const url=checkedURL(data.url,'get')
 const pdf=data.mime==='application/pdf'
 dialog.innerHTML='<div class="dialog-head"><h2 id="resource-title" dir="auto"></h2><button type="button" class="icon-btn" aria-label="'+t('إغلاق','Close')+'">'+icon('close')+'</button></div>'+
  (pdf?'<iframe referrerpolicy="no-referrer"></iframe><a target="_blank" rel="noopener noreferrer" class="link">'+t('فتح ملف PDF في نافذة جديدة','Open PDF in a new window')+'</a>':'<video controls playsinline crossorigin="anonymous" preload="metadata"></video>')+
  '<p class="hint" role="status"></p><button class="secondary renew">'+t('تجديد رابط العرض','Refresh viewing link')+'</button>'
 dialog.querySelector('h2').textContent=data.title
 dialog.querySelector('.icon-btn').onclick=()=>dialog.close()
 const viewer=dialog.querySelector(pdf?'iframe':'video')
 viewer.title=data.title
 const note=dialog.querySelector('p'), refresh=dialog.querySelector('.renew')
 let lastTime=0, lastRetry=0, resume=false
 function optionalURL(raw){
   if(!raw)return null
   try{return checkedURL(raw,'get')}catch{return null}
 }
 const setURL=(value,resource)=>{
   if(pdf)dialog.querySelector('a').href=value
   else{
     const position=lastTime, wasPlaying=resume
     const poster=optionalURL(resource.posterURL), captions=optionalURL(resource.captionsURL)
     if(poster)viewer.poster=poster
     else viewer.removeAttribute('poster')
     const previous=viewer.querySelector('track')
     const mode=previous?.track.mode
     previous?.remove()
     if(captions){
       const track=document.createElement('track')
       track.kind='subtitles';track.srclang='ar';track.label='العربية'
       track.default=mode===undefined||mode==='showing'
       track.src=captions
       viewer.append(track)
       if(mode)track.track.mode=mode
     }
     viewer.onloadedmetadata=()=>{
       if(play!==playing||!dialog.open)return
       if(position>0)viewer.currentTime=Math.min(position,viewer.duration||position)
       if(wasPlaying)void viewer.play().catch(()=>{})
     }
   }
   viewer.src=value
 }
 async function renew(){
   if(refresh.disabled||play!==playing)return
   refresh.disabled=true
   try{
     const next=await call('media',params,generation)
     if(play!==playing)return
     note.textContent=''
     setURL(checkedURL(next.url,'get'),next)
   }catch(e){
     if(play===playing){dialog.close();notify(e.message)}
   }finally{refresh.disabled=false}
 }
 refresh.onclick=renew
 if(!pdf){
   viewer.onplay=()=>{resume=true}
   viewer.onpause=()=>{if(!viewer.error)resume=false}
   viewer.ontimeupdate=()=>{if(viewer.currentTime>0)lastTime=viewer.currentTime}
   viewer.onerror=()=>{
     if(!dialog.open||play!==playing)return
     // A later range request may outlive the signed URL. Throttle failures on invalid media.
     if(Date.now()-lastRetry>60000){lastRetry=Date.now();void renew()}
     else note.textContent=t('تعذّر تشغيل الفيديو. جرّب تجديد الرابط أو تحقّق من صيغة الفيديو.','Playback failed. Refresh the link or check the video format.')
   }
 }
 setURL(url,data);dialog.showModal()
}
async function load(){
 reset();showHeader()
 if(!identity)return gate('sign_in')
 const generation=epoch
 root.innerHTML='<p class="loading" role="status">'+t('جارٍ فتح الكورس…','Opening course…')+'</p>'
 try{
   const state=await call(admin?'editor':'catalog',{},generation)
   if(generation!==epoch)return
   // The editor endpoint checks ownership before returning its private outline.
   if(admin?state.owner===false:state.owner!==true)return gate('owner_only')
   const view=admin?await import('./admin.mjs?v=sessions15'):await import('./learner.mjs?v=stakeholders17')
   if(generation!==epoch)return
   showHeader(true)
   if(admin && requestedSession && state.sessions?.some(s=>s.code===requestedSession))
     header.querySelector('.language').href+='&session='+encodeURIComponent(requestedSession)
   unmount=view.mount(root,state,{t,escape,icon,notify,viewer:identity,reload:load,busy:v=>{busy=v},
     uploadSupport:p=>uploadSupport(p,generation),downloadSupport:(f,preview)=>downloadSupport(f,preview,generation),
     media:p=>media(p,generation),request:(a,p)=>call(a,p,generation),upload:p=>upload(p,generation)})
 }catch{if(generation===epoch)gate('unavailable')}
}
header.addEventListener('click',async e=>{
 if(busy){e.preventDefault();notify(t('انتظر اكتمال الحفظ.','Wait for saving to finish.'));return}
 if(e.target.closest('#logout')){
   reset()
   try{
    const {error}=await client.auth.signOut({scope:'local'})
    if(error)throw error
    identity=null;gate('sign_in')
   }catch{gate('unavailable')}
 }
})
window.addEventListener('beforeunload',e=>{if(busy){e.preventDefault();e.returnValue=''}})
window.addEventListener('pagehide',reset)
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
showHeader()
try{
 client=await createAuthClient()
 const {data,error}=await client.auth.getSession()
 if(error)throw error
 identity=data.session?.user?.id||null
 client.auth.onAuthStateChange((event,session)=>{
   const id=session?.user?.id||null
   if(id!==identity||event==='SIGNED_OUT'){
     identity=id;reset();showHeader()
     setTimeout(load,0)
   }
 })
 await load()
}catch{gate('unavailable')}
