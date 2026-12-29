import {checkedURL} from './transfer.mjs'

export const clock=value=>{
  const total=Math.max(0,Math.floor(value))
  return Math.floor(total/60)+':'+String(total%60).padStart(2,'0')
}
function safeLink(value){
  if(value)try{return checkedURL(value,'get')}catch{}
  return ''
}

// Only a position is kept on this device, scoped to account and released revision.
export function mountVideo(host,item,api,source) {
  const {t,escape,viewer}=api
  const storageKey='cphq.position.'+viewer+'.'+item.id+'.'+item.revisionId
  let last=0, disposed=false, loading=false, retryAt=0, wasPlaying=false, speed=1
  let savedTime=-1, captionMode, previous=-1
  try{last=Math.max(0, Number(localStorage.getItem(storageKey))||0)}catch{}
  const chapters=item.info?.chapters||[]
  host.innerHTML=`<div class="lesson-frame">
      <video controls playsinline preload="metadata" crossorigin="anonymous" dir="ltr"></video>
      <div class="loading-film" role="status">${t('جارٍ تجهيز الفيديو…','Loading video…')}</div>
    </div>
    <div class="film-tools">
      <div class="seek-buttons" dir="ltr">
        <button type="button" data-skip="-10" aria-label="${t('رجوع عشر ثوانٍ','Back ten seconds')}">↶ 10</button>
        <button type="button" data-skip="10" aria-label="${t('تقديم عشر ثوانٍ','Forward ten seconds')}">10 ↷</button>
      </div>
      <label class="speed"><span>${t('السرعة','Speed')}</span>
        <select aria-label="${t('سرعة التشغيل','Playback speed')}" dir="ltr">${[0.75,1,1.25,1.5,1.75,2].map(n=>`<option value="${n}"${n===1?' selected':''}>${n}×</option>`).join('')}</select>
      </label>
      <button type="button" data-full><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/></svg>${t('ملء الشاشة','Full screen')}</button>
    </div>
    <div class="film-issue" hidden role="status"><span></span><button type="button" data-retry>${t('إعادة المحاولة','Retry')}</button></div>
    <div class="film-chapters"></div>`
  const video=host.querySelector('video'), error=host.querySelector('.film-issue')
  const spinner=host.querySelector('.loading-film'), list=host.querySelector('.film-chapters')
  const full=host.querySelector('[data-full]')
  video.title=item.info?.label||item.title
  function save(){
    if(savedTime===last)return
    savedTime=last
    try{
      if(last>3 && !(video.duration>0 && last>video.duration-3))localStorage.setItem(storageKey,String(last))
      else localStorage.removeItem(storageKey)
    }catch{}
  }
  function message(text){
    spinner.hidden=true
    error.hidden=false
    error.querySelector('span').textContent=text
  }
  function highlight(time) {
    let current=-1
    for(const [i,step] of chapters.entries())if(step.time<=time+.05)current=i
    if(current===previous)return
    list.querySelector('[aria-current]')?.removeAttribute('aria-current')
    list.querySelector('[data-cue="'+current+'"]')?.setAttribute('aria-current','true')
    previous=current
  }
  if(chapters.length){
    list.innerHTML=`<h2>${t('فصول الفيديو','Chapters')}</h2><ol>${chapters.map((c,i)=>`<li><button type="button" data-cue="${i}"><time dir="ltr">${clock(c.time)}</time><bdi>${escape(c.title)}</bdi></button></li>`).join('')}</ol>`
    highlight(last)
  }
  const needsSource=host.querySelectorAll('[data-cue],[data-skip],[data-full]')
  function enable(enabled){for(const el of needsSource)el.disabled=!enabled}
  async function renew(){
    if(disposed||loading)return
    loading=true;enable(false)
    error.hidden=true
    spinner.hidden=false
    try {
      const data=await source()
      if(disposed)return
      const url=checkedURL(data.url,'get')
      const previousTrack=video.querySelector('track')
      if(previousTrack)captionMode=previousTrack.track.mode
      previousTrack?.remove()
      const poster=safeLink(data.posterURL)
      if(poster)video.poster=poster
      else if(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(data.still||''))video.poster=data.still
      const captions=safeLink(data.captionsURL)
      if(captions){
        const track=document.createElement('track')
        track.kind='subtitles';track.srclang='ar';track.label='العربية'
        track.default=captionMode==='showing'
        track.src=captions
        video.append(track)
        // Load while the short-lived URL is valid, even if captions are not shown yet.
        track.track.mode=captionMode==='showing'?'showing':'hidden'
      }
      const resume=wasPlaying
      video.onloadedmetadata=()=>{
        if(disposed)return
        if(last>0&&last<video.duration-3)video.currentTime=last
        video.playbackRate=speed
        if(resume)void video.play().catch(()=>{})
      }
      video.src=url
      enable(true)
      spinner.hidden=true
    }catch(e){if(!disposed)message(e.message||t('تعذّر تحميل الفيديو.','Unable to load the video.'))}
    finally{loading=false}
  }
  video.ontimeupdate=()=>{
    if(video.readyState>0 && !video.ended && video.currentTime>0){
      last=video.currentTime
      if(Math.abs(last-savedTime)>5)save()
      highlight(last)
    }
  }
  video.onplay=()=>{wasPlaying=true;error.hidden=true}
  video.onpause=()=>{if(!video.error)wasPlaying=false;save()}
  video.onended=()=>{wasPlaying=false;last=0;save();highlight(0)}
  video.onerror=()=>{
    if(disposed||loading)return
    if(Date.now()>retryAt){retryAt=Date.now()+45000;void renew()}
    else message(t('توقف تحميل الفيديو. أعد المحاولة للمتابعة من موضعك.','Video interrupted. Retry to resume.'))
  }
  host.querySelector('[data-retry]').onclick=()=>void renew()
  host.querySelector('select').onchange=e=>{speed=Number(e.target.value);video.playbackRate=speed}
  for(const b of host.querySelectorAll('[data-skip]'))b.onclick=()=>{
    last=Math.max(0,Math.min(video.duration||Infinity,(video.readyState?video.currentTime:last)+Number(b.dataset.skip)))
    if(video.readyState)video.currentTime=last
    highlight(last)
  }
  list.onclick=e=>{
    const button=e.target.closest('[data-cue]')
    if(!button)return
    const time=chapters[Number(button.dataset.cue)].time
    last=time;highlight(time)
    if(video.readyState)video.currentTime=time
    if(video.getBoundingClientRect().top<0)video.scrollIntoView({block:'center'})
    void video.play().catch(()=>{})
  }
  full.onclick=async()=>{
    try{
      if(video.requestFullscreen)await video.requestFullscreen()
      else if(video.webkitEnterFullscreen)video.webkitEnterFullscreen()
      else if(video.webkitRequestFullscreen)video.webkitRequestFullscreen()
      else throw new Error()
    }catch{api.notify(t('استخدم زرّ ملء الشاشة داخل الفيديو.','Use the full-screen control in the video.'))}
  }
  void renew()
  return ()=>{
    disposed=true
    save()
    video.onloadedmetadata=video.onpause=video.onerror=video.ontimeupdate=video.onended=video.onplay=null
    video.pause();video.replaceChildren();video.removeAttribute('poster');video.removeAttribute('src');video.load()
    host.replaceChildren()
  }
}
