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
  const parts=item.parts?.length>1 ? item.parts : [item]
  const split=parts.length>1
  const key=p=>p.id+'.'+p.revisionId
  const prefix='cphq.position.'+viewer+'.'
  const storageKey=prefix+parts.map(key).join('.')
  const offsets=[0]
  for(const p of parts)offsets.push(offsets.at(-1)+(Number(p.info?.duration)||0))
  const total=offsets.at(-1)
  const partAt=time=>parts.reduce((match,p,i)=>time>=offsets[i]?i:match,0)
  const chapters=parts.flatMap((part,i)=>(part.info?.chapters||[]).map(c=>({...c,time:offsets[i]+c.time})))
  // Use the complete timeline for bookmarks, chapter times and jumps. The
  // media element only uses time relative to the currently loaded source.
  let last=0, disposed=false, loading=false, retryAt=0, wasPlaying=false, speed=1
  let savedTime=-1, captionMode, previous=-1
  try{
    const saved=localStorage.getItem(storageKey)
    last=Math.max(0,Number(saved)||0)
    if(split && saved===null){
      parts.forEach((part,i)=>{
        const value=Number(localStorage.getItem(prefix+key(part)))
        if(value>0 && value<part.info.duration)last=offsets[i]+value
      })
    }
  }catch{}
  if(total&&last>=total)last=0
  let part=partAt(last)
  if(split && Number.isInteger(item.startPart) && parts[item.startPart] && item.startPart!==part){
    part=item.startPart;last=offsets[part]
  }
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
    ${split?`<div class="film-parts" role="group" aria-label="${t('أجزاء الفيديو','Video parts')}">
      ${parts.map((p,i)=>`<button type="button" data-part="${i}" aria-pressed="${i===part}">${t('الجزء ','Part ')}${i+1}</button>`).join('')}
      <bdi dir="ltr" class="film-time"></bdi>
    </div>`:''}
    <div class="film-issue" hidden role="status"><span></span><button type="button" data-retry>${t('إعادة المحاولة','Retry')}</button></div>
    <div class="film-chapters"></div>`
  const video=host.querySelector('video'), error=host.querySelector('.film-issue')
  const spinner=host.querySelector('.loading-film'), list=host.querySelector('.film-chapters')
  const full=host.querySelector('[data-full]')
  const timeLabel=host.querySelector('.film-time')
  const choices=host.querySelectorAll('[data-part]')
  video.title=item.info?.label||item.title
  function save(){
    if(savedTime===last)return
    savedTime=last
    try{
      const duration=split?total:video.duration
      if(last>3 && !(duration>0 && last>duration-3))localStorage.setItem(storageKey,String(last))
      else if(split)localStorage.setItem(storageKey,'0')
      else localStorage.removeItem(storageKey)
    }catch{}
  }
  function message(text){
    spinner.hidden=true
    error.hidden=false
    error.querySelector('span').textContent=text
  }
  function highlight(time) {
    if(timeLabel)timeLabel.textContent=clock(time)+' / '+clock(total)
    let current=-1
    for(const [i,step] of chapters.entries())if(step.time<=time+.05)current=i
    if(current===previous)return
    list.querySelector('[aria-current]')?.removeAttribute('aria-current')
    list.querySelector('[data-cue="'+current+'"]')?.setAttribute('aria-current','true')
    previous=current
  }
  if(chapters.length){
    list.innerHTML=`<h2>${t('فصول الفيديو','Chapters')}</h2><ol>${chapters.map((c,i)=>`<li><button type="button" data-cue="${i}"><time dir="ltr">${clock(c.time)}</time><bdi>${escape(c.title)}</bdi></button></li>`).join('')}</ol>`
  }
  highlight(last)
  const needsSource=host.querySelectorAll('[data-cue],[data-skip],[data-full],[data-part]')
  function enable(enabled){for(const el of needsSource)el.disabled=!enabled}
  async function renew(){
    if(disposed||loading)return
    loading=true;enable(false)
    error.hidden=true
    spinner.hidden=false
    try {
      const data=await source(parts[part])
      if(disposed)return
      const url=checkedURL(data.url,'get')
      const previousTrack=video.querySelector('track')
      if(previousTrack)captionMode=previousTrack.track.mode
      previousTrack?.remove()
      const poster=safeLink(data.posterURL)
      if(poster)video.poster=poster
      else if(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(data.still||''))video.poster=data.still
      else video.removeAttribute('poster')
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
        const local=last-offsets[part]
        if(local>0&&local<video.duration)video.currentTime=local
        video.playbackRate=speed
        if(resume)void video.play().catch(()=>{wasPlaying=false})
      }
      video.src=url
      enable(true)
      spinner.hidden=true
    }catch(e){if(!disposed)message(e.message||t('تعذّر تحميل الفيديو.','Unable to load the video.'))}
    finally{loading=false}
  }
  video.ontimeupdate=()=>{
    if(!loading && video.readyState>0 && !video.ended && !video.error){
      last=offsets[part]+video.currentTime
      if(Math.abs(last-savedTime)>5)save()
      highlight(last)
    }
  }
  video.onplay=()=>{wasPlaying=true;error.hidden=true}
  video.onpause=()=>{if(!loading&&!video.error)wasPlaying=false;save()}
  video.onended=()=>{
    if(loading)return
    if(part+1<parts.length){seek(offsets[part+1],true);return}
    wasPlaying=false;last=0;save();highlight(0)
  }
  video.onerror=()=>{
    if(disposed||loading)return
    if(Date.now()>retryAt){retryAt=Date.now()+45000;void renew()}
    else message(t('توقف تحميل الفيديو. أعد المحاولة للمتابعة من موضعك.','Video interrupted. Retry to resume.'))
  }
  host.querySelector('[data-retry]').onclick=()=>void renew()
  host.querySelector('select').onchange=e=>{speed=Number(e.target.value);video.playbackRate=speed}
  function seek(time,play){
    if(loading||disposed)return
    const next=partAt(time)
    last=time;highlight(time);save()
    if(next!==part){
      video.pause()
      part=next;wasPlaying=play;retryAt=0
      for(const button of choices)button.setAttribute('aria-pressed',String(Number(button.dataset.part)===part))
      void renew()
    }else{
      if(video.readyState)video.currentTime=time-offsets[part]
      if(play)void video.play().catch(()=>{})
    }
  }
  for(const b of choices)b.onclick=()=>seek(offsets[Number(b.dataset.part)],true)
  for(const b of host.querySelectorAll('[data-skip]'))b.onclick=()=>{
    const now=video.readyState?offsets[part]+video.currentTime:last
    const limit=split?total:(video.duration||Infinity)
    seek(Math.max(0,Math.min(limit,now+Number(b.dataset.skip))),!video.paused)
  }
  list.onclick=e=>{
    const button=e.target.closest('[data-cue]')
    if(!button)return
    const time=chapters[Number(button.dataset.cue)].time
    seek(time,true)
    if(video.getBoundingClientRect().top<0)video.scrollIntoView({block:'center'})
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
