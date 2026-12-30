// The directory describes the authenticated syllabus. A domain link never
// authorizes a lesson or creates an activity that was not released.
export function courseRoute(url,modules,current){
  const id=url.searchParams.get('lesson')
  if(id || ['#lesson-practice','#course-files'].includes(url.hash))return {page:'activity'}
  const selected=modules.find(m=>m.code===url.searchParams.get('module'))
  if(!selected)return {page:'course'}
  return {page:selected.code===current?'module':'preview',selected}
}

export function directory(tree,api,path,helpers){
  const {plan,opening}=tree
  const {course}=plan
  const {t,escape,icon,request}=api
  const {format,ref,meta,courseMap,progress}=helpers
  const lang=t('ar','en')
  const {pair}=path
  const current=plan.path[0].code
  const domains=course?.modules
  if(!Array.isArray(domains)||!domains.some(m=>m.code===current)||!course?.summary||!course.goals?.length)return
  const start=opening.find(i=>i.id===plan.open?.[0])
  const route=courseRoute(new URL(location.href),domains,current)
  const url=(code,l=lang)=>'/cphq-course.html?lang='+l+(code?'&module='+encodeURIComponent(code):'')
  const number=code=>t('المجال','Module')+' '+code
  const href=m=>`data-module="${escape(m.code)}" href="${escape(url(m.code))}"`
  const homeName=t('الرئيسية','Home')
  const homeIcon='<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.8"><path d="m3 10 9-8 9 8v11h-6v-7H9v7H3Z"/></svg>'
  const bar=active=>`<nav class="module-bar" aria-label="${t('التنقّل بين المجالات','Module navigation')}">
    <a data-home href="${url()}" aria-label="${t('الصفحة الرئيسية للدورة','Course home')}">${homeIcon}<span>${homeName}</span></a>
    <span class="bar-caption">${t('المجالات','Modules')}</span>
    ${domains.map(m=>{
      const name=escape(number(m.code)+' · '+m[lang])
      return `<a ${href(m)} aria-label="${name}" title="${name}" ${m.code===active?'aria-current="page"':''}>${escape(m.code)}</a>`
    }).join('')}
  </nav>`

  function landing(){
    const last=progress.last()
    const resume=last&&last!==start&&!progress.done(last)
    return `<div class="course-home">
      <section class="course-intro" aria-labelledby="course-heading">
        <div class="course-about">
          <h1 id="course-heading">${pair(course)}</h1>
          <p>${format(course.summary[lang])}</p>
          <div class="course-actions">
            ${start?`<a ${ref(start)}>${icon(progress.done(start)?'saved':'video')}${t('شاهد مقدمة الدورة','Watch course introduction')} <bdi dir="ltr">${meta(start)}</bdi></a>`:''}
            ${courseMap?`<a ${ref(courseMap)}>${icon('book')}${t('خريطة الدورة','Course map')}</a>`:''}
          </div>
        </div>
        <div class="course-goals">
          <h2>${t('أهداف الدورة','What you’ll learn')}</h2>
          <ul>${course.goals.map(g=>`<li>${icon('check')}<span>${format(g[lang])}</span></li>`).join('')}</ul>
        </div>
      </section>
      <section class="course-directory" aria-labelledby="directory-heading">
        <div class="directory-heading">
          <h2 id="directory-heading">${t('مجالات الدورة','Course modules')}</h2>
          ${resume?`<a class="course-resume" ${ref(last)}>${icon(last.kind==='video'?'video':last.kind==='practice'?'quiz':'book')}${t('تابع التعلّم','Resume learning')}</a>`:''}
        </div>
        <ol>${domains.map(m=>`<li>
          <a ${href(m)} class="domain-card${m.code===current?' has-materials':''}">
            <span class="domain-num">${escape(m.code)}</span>
            <span class="domain-title">${pair(m)}</span>
            <span class="domain-state">${m.code===current?t('دروس متاحة','Lessons available'):t('خطة المجال','Module outline')}</span>
            ${icon('down')}
          </a>
        </li>`).join('')}</ol>
      </section>
    </div>`
  }

  function outlinePage(m,parts){
    return `<section class="module-preview">
      <div class="module-eyebrow">${escape(number(m.code))}</div>
      <h1 id="lesson-title">${pair(m)}</h1>
      <h2>${t('هدف المجال','Learning objective')}</h2>
      <p>${format(m.aim[lang])}</p>
      <p class="preview-note">${icon('info')}${t('هذه خطة المجال. لم تُنشر دروسه بعد.','This module outline is available. Lessons have yet to be published.')}</p>
      <h2>${t('موضوعات المجال','Module topics')}</h2>
      ${parts.map(part=>`${part.ar||part.en?`<h3>${pair(part)}</h3>`:''}
        <ol>${part.topics.map(topic=>`<li><bdi dir="ltr">${escape(topic.code)}</bdi><span>${pair(topic)}</span></li>`).join('')}</ol>`).join('')}
    </section>`
  }
  function mount(root){
    let retired=false
    const m=route.selected
    const language=document.querySelector('#course-header .language')
    if(language)language.href=url(m?.code,t('en','ar'))
    document.title=(m?number(m.code)+' · '+m[lang]:course[lang])+' | Tamayuz 10X'
    if(!m)root.innerHTML=landing()
    else{
      root.innerHTML=bar(m.code)+'<div class="preview-surface"></div>'
      const panel=root.querySelector('.preview-surface')
      async function show(){
        panel.innerHTML=`<p class="book-loading" role="status">${t('جارٍ فتح خطة المجال…','Loading module outline…')}</p>`
        try{
          const page=await request('lesson',{itemId:courseMap.id,revisionId:courseMap.revisionId})
          if(retired)return
          const match=page.content?.domains?.find(d=>d.en===m.en)
          if(page.format!=='map'||!match?.parts?.length)throw new Error()
          panel.innerHTML=outlinePage(m,match.parts)
        }catch{
          if(retired)return
          panel.innerHTML=`<div class="page-error" role="alert"><p>${t('تعذّر فتح خطة المجال.','Unable to open the module outline.')}</p><button class="secondary">${t('أعد المحاولة','Try again')}</button></div>`
          panel.querySelector('button').onclick=show
        }
      }
      void show()
    }
    return ()=>{retired=true;root.replaceChildren()}
  }
  return {route,bar,mount,current,start}
}
