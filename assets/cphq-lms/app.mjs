import {createAuthClient} from '/assets/js/assessment-auth-client.js'
import {icon} from './icons.mjs'
import {checkedURL, transfer} from './transfer.mjs'

const lang=document.documentElement.lang
const t=(a,e)=>lang==='ar'?a:e
const admin=document.body.dataset.view==='admin'
const header=document.getElementById('course-header'), root=document.getElementById('main')
const dialog=document.getElementById('media'), notice=document.getElementById('notice')
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const cfg=window.TAMAYUZ_AUTH_CONFIG
const endpoint=new URL('cphq-lms',cfg.publicConfigEndpoint).href
const accountNext=encodeURIComponent(location.pathname+'?lang='+lang)
let client, identity, epoch=0, unmount, timer, busy=false, playing=0
const messages={
 sign_in:t('سجّل الدخول بحساب تميّز لفتح الكورس.','Sign in with your Tamayuz account to open the course.'),
 owner_only:t('إدارة الكورس متاحة للمالك فقط.','Only the course owner can open the editor.'),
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
 header.innerHTML='<a href="/cphq-free.html" class="brand" dir="ltr"><img src="/assets/cphq-lms/studio.svg" alt="" width="43" height="43"><div>Tamayuz <strong>10X</strong><small>'+ (admin?'LMS STUDIO':'CPHQ')+'</small></div></a>'+
   switcher+'<div class="utils"><a href="?lang='+t('en','ar')+'" class="language">'+icon('language')+t('English','العربية')+'</a>'+
   (identity?'<button id="logout" class="link">'+t('خروج','Sign out')+'</button>':'')+'</div>'
}
function reset(){
 epoch++;playing++;busy=false
 unmount?.();unmount=null
 if(dialog.open)dialog.close()
 dialog.replaceChildren();root.replaceChildren()
 clearTimeout(timer);notice.classList.remove('show');notice.textContent=''
}
function gate(code){
 reset();showHeader()
 const login=code==='sign_in',denied=code==='owner_only'
 const authLink=(path,label,style)=>'<a class="'+style+'" href="'+path+'?lang='+lang+'&amp;next='+accountNext+'">'+label+'</a>'
 root.innerHTML='<section class="panel blank gate">'+icon(admin?'admin':'cap')+'<h1 dir="ltr">CPHQ</h1><p role="status">'+(messages[code]||messages.unavailable)+'</p><div class="actions">'+
   (login?authLink(cfg.loginPath,t('تسجيل الدخول','Sign in'),'primary')+(admin?'':authLink(cfg.registerPath,t('إنشاء حساب','Create account'),'secondary')):denied?
   '<a class="primary" href="/cphq-course.html?lang='+lang+'">'+t('واجهة المتعلّم','Learner view')+'</a>':
   '<button class="primary" id="retry">'+t('إعادة المحاولة','Try again')+'</button>')+'</div></section>'
 root.querySelector('#retry')?.addEventListener('click',()=>location.reload())
}
async function call(action,params={},generation=epoch){
 const {data:{session}}=await client.auth.getSession()
 if(generation!==epoch||!session||session.user.id!==identity)throw new Error(messages.sign_in)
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
function endMedia(){
 playing++
 const video=dialog.querySelector('video')
 if(video){video.pause();video.removeAttribute('src');video.load()}
 dialog.replaceChildren()
}
dialog.addEventListener('close',endMedia)
async function media(params,generation){
 const play=++playing
 const data=await call('media',params,generation)
 if(play!==playing)return
 const url=checkedURL(data.url,'get')
 const pdf=data.mime==='application/pdf'
 dialog.innerHTML='<div class="dialog-head"><h2 id="resource-title" dir="auto"></h2><button type="button" class="icon-btn" aria-label="'+t('إغلاق','Close')+'">'+icon('close')+'</button></div>'+
  (pdf?'<iframe referrerpolicy="no-referrer"></iframe><a target="_blank" rel="noopener noreferrer" class="link">'+t('فتح ملف PDF في نافذة جديدة','Open PDF in a new window')+'</a>':'<video controls playsinline preload="metadata"></video>')+
  '<p class="hint" role="status"></p><button class="secondary renew">'+t('تجديد رابط العرض','Refresh viewing link')+'</button>'
 dialog.querySelector('h2').textContent=data.title
 dialog.querySelector('.icon-btn').onclick=()=>dialog.close()
 const viewer=dialog.querySelector(pdf?'iframe':'video')
 viewer.title=data.title
 const note=dialog.querySelector('p'), refresh=dialog.querySelector('.renew')
 let lastTime=0, automatic=0
 const setURL=value=>{
   if(pdf)dialog.querySelector('a').href=value
   else if(lastTime>0)viewer.onloadedmetadata=()=>{viewer.currentTime=Math.min(lastTime,viewer.duration||lastTime)}
   viewer.src=value
 }
 async function renew(){
   if(refresh.disabled||play!==playing)return
   refresh.disabled=true
   try{
     const next=await call('media',params,generation)
     if(play!==playing)return
     note.textContent=''
     setURL(checkedURL(next.url,'get'))
   }catch(e){
     if(play===playing){dialog.close();notify(e.message)}
   }finally{refresh.disabled=false}
 }
 refresh.onclick=renew
 if(!pdf){
   viewer.ontimeupdate=()=>{if(viewer.currentTime>0)lastTime=viewer.currentTime}
   viewer.onerror=()=>{
     if(!dialog.open||play!==playing)return
     if(!automatic++)void renew()
     else note.textContent=t('تعذّر تشغيل الفيديو. جرّب تجديد الرابط أو تحقّق من صيغة الفيديو.','Playback failed. Refresh the link or check the video format.')
   }
 }
 setURL(url);dialog.showModal()
}
async function load(){
 reset();showHeader()
 if(!identity)return gate('sign_in')
 const generation=epoch
 root.innerHTML='<p class="loading" role="status">'+t('جارٍ فتح الكورس…','Opening course…')+'</p>'
 try{
   const state=await call(admin?'editor':'catalog',{},generation)
   if(generation!==epoch)return
   const view=admin?await import('./admin.mjs?v=2'):await import('./learner.mjs')
   if(generation!==epoch)return
   showHeader(admin||state.owner===true)
   unmount=view.mount(root,state,{t,escape,icon,notify,reload:load,busy:v=>{busy=v},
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
