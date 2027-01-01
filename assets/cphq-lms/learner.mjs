import {directory} from './course.mjs?v=course7'
import {learningModule} from './module.mjs?v=stakeholders17'
import {hierarchy} from './hierarchy.mjs?v=module6'
import {outline,practiceCount} from './outline.mjs?v=practice12'
import {mountVideo,clock} from './watch.mjs?v=module6'
import {checkedURL} from './transfer.mjs'
import {mountPractice} from './practice.mjs?v=clinic16'
import {mountMaterials} from './materials.mjs?v=player4'

const pages={
  article:async()=> (await import('./article.mjs?v=lesson1')).mountArticle,
  case:async()=> (await import('./case.mjs?v=lesson1')).mountCase,
  map:async()=> (await import('./maps.mjs?v=path2')).mountMap
}
const caret='<svg aria-hidden="true" class="to-next" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m7 4 6 6-6 6"/></svg>'
function arabicTitle(input){
  if(!/[\u0600-\u06ff]/.test(input))return input
  return input.replace(/[a-zA-Z0-9]+(?:[. -]+[a-zA-Z0-9]+)*/g,w=>'\u2066'+w+'\u2069')
}
export function mount(root,state,api){
  const {t,escape,icon,request}=api
  const lang=t('ar','en')
  const modules=state.modules.map(m=>({...m,items:m.items.filter(i=>i.revisionId&&['video','reading'].includes(i.kind))})).filter(m=>m.items.length)
  if(!modules.length){
    root.innerHTML=`<section class="panel blank course-empty">${icon('book')}<h1>CPHQ</h1><p>${t('لم تُنشر دروس بعد','No lessons published yet')}</p><button type="button" class="secondary">${t('تحديث القائمة','Refresh list')}</button></section>`
    root.querySelector('button').onclick=api.reload
    return ()=>{}
  }
  let index=0, retired=false, version=0, cleanup
  const tree=outline(modules,t)
  const {plan,sequence,steps,opening,tools,archive,other,practice,extras}=tree
  const count=plan?opening.length+steps.length+other.length:sequence.length-2
  const map=tools.find(i=>i.info?.format==='map' && i.info.plan)
  const study=tools.find(i=>i.info?.format==='case')
  const byId=id=>sequence.findIndex(i=>i.id===id||i.parts?.some(p=>p.id===id))
  const urlFor=(item,l=lang)=>'/cphq-course.html?lang='+l+(item.id==='overview'?
    (catalog?'&module='+encodeURIComponent(catalog.current):''):'&lesson='+encodeURIComponent(item.id))
  const format=value=>escape(arabicTitle(value))
  const path=hierarchy(plan,api,format)
  const {label,title}=path
  const courseMap=tools.find(i=>i.info?.format==='map' && i!==map)
  const ref=item=>` data-go="${item.id}" href="${escape(urlFor(item))}"`
  const meta=item=>item.set ? practiceCount(item.spec.count,item.set,t) : item.kind==='video' ? (item.info?.duration ? clock(item.info.duration) : t('فيديو','Video')) :
    item.info?.minutes ? item.info.minutes+t(' د',' min') : t('قراءة','Reading')
  const menuItem=item=>{
    const symbol=item.kind==='video'?'video':item.kind==='practice'?'quiz':item.kind==='extras'?'download':'book'
    const marker=item.step?`<span class="step-no">${item.step}</span>`:icon(symbol)
    const duration=item.kind==='extras'?'':meta(item)
    const option=item.spec?.optional?`<em class="optional">${t('اختياري','Optional')}</em>`:''
    const detail=item.step?`<span class="step-meta">${icon(symbol)}<small dir="auto">${duration}</small>${option}</span>`:''
    return `<a class="toc-row${item.step?' step-row':''}" ${item.revisionId?'data-resource="'+item.id+'"':''} ${ref(item)}>
      ${marker}<span>${title(item)}${detail}</span>${item.step?'':'<small dir="auto">'+duration+'</small>'}</a>`
  }
  const section=(text,list)=>list.length?`<div class="toc-group"><h3>${text}</h3>${list.map(menuItem).join('')}</div>`:''
  const course=path.complete?learningModule(tree,api,path,{ref,meta,format,map,domainParts:state.domainParts,sessionFiles:state.sessionFiles,owner:state.owner}):null
  const catalog=course&&directory(tree,api,path,{ref,meta,format,courseMap,progress:course.progress})
  if(catalog && ['course','preview'].includes(catalog.route.page))return catalog.mount(root)
  const contentsLabel=catalog?t('محتوى المجال','Module contents'):t('محتوى الدورة','Contents')
  const navContent=course?course.navigation():plan?
    path.contents({opening,steps},menuItem,section)+
    section(t('دروس أخرى','More lessons'),other)+
    section(t('الخرائط والتطبيق والمرفقات','Maps, case study and resources'),[...tools,extras])
    :null
  const topic=m=>escape(m.title||t('دروس الدورة','Course lessons'))
  root.innerHTML=`${catalog?'<div class="module-bar-slot"></div>':''}<div class="lesson-shell${catalog?' in-directory':''}${course?' with-module':''}">
    <nav class="lesson-top" aria-label="${t('التنقل بين الدروس','Lesson navigation')}">
      <button type="button" id="contents-toggle" aria-controls="course-index" aria-expanded="false">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12"/></svg>
        ${contentsLabel}</button>
      ${course?`<a class="module-return" ${ref(course.home)}>${icon('modules')}${catalog?t('خطة المجال','Module overview'):path.domainLabel}</a>`:''}
      <div class="wide-kicker">${format(path.course||'CPHQ')}</div>
      <div class="quick-nav"></div>
    </nav>
    <div class="lesson-body">
      <nav id="course-index" class="toc" aria-label="${contentsLabel}">
        <div class="toc-head"><h2>${contentsLabel}</h2><button type="button" data-refresh aria-label="${t('تحديث الدروس','Refresh course')}" title="${t('تحديث الدروس','Refresh course')}">↻</button></div>
        ${navContent??`${modules.map(m=>`<div class="toc-group"><h3><bdi>${topic(m)}</bdi></h3>${m.items.map(menuItem).join('')}</div>`).join('')}
        <div class="toc-more">${[practice,extras].map(i=>`<a class="toc-row" ${ref(i)}>${icon(i===practice?'quiz':'download')}<span>${title(i)}</span></a>`).join('')}</div>`}
      </nav>
      <div class="lesson-stage">
        <div class="lesson-head"></div>
        <div class="lesson-surface"></div>
        <div class="module-completion" aria-live="polite"></div>
        <div class="session-support"></div>
        <nav class="lesson-bottom" aria-label="${t('متابعة الدورة','Continue course')}"></nav>
        <div class="lesson-links"></div>
      </div>
    </div>
  </div>`
  const menu=root.querySelector('#course-index'), toggle=root.querySelector('#contents-toggle')
  const refreshMenu=course?.setup(menu)
  const shell=root.querySelector('.lesson-shell')
  const completion=root.querySelector('.module-completion')
  const lessonGroup=menu.querySelector('.path-lesson')
  const surface=root.querySelector('.lesson-surface')
  const head=root.querySelector('.lesson-head')
  const toggleContent=toggle.innerHTML
  const sideOpen=b=>{
    menu.classList.toggle('is-open',b)
    toggle.setAttribute('aria-expanded',String(b))
    if(course)toggle.innerHTML=b?icon('close')+t('إغلاق القائمة','Close menu'):toggleContent
    if(b && sequence[index]?.step && lessonGroup)lessonGroup.open=true
  }
  toggle.onclick=e=>{
    const opening=!menu.classList.contains('is-open')
    sideOpen(opening)
    if(opening&&e.detail===0){
      const current=menu.querySelector('[aria-current="page"]')
      const target=current?.getClientRects().length?current:menu.querySelector('input[type="search"],a[data-go]')
      target?.focus()
    }
  }
  toggle.onkeydown=menu.onkeydown=e=>{
    if(e.key==='Escape' && menu.classList.contains('is-open')){sideOpen(false);toggle.focus()}
  }
  root.querySelector('[data-refresh]').onclick=()=>api.reload()
  const infer=()=>{
    const url=new URL(location.href)
    const id=url.searchParams.get('lesson')||({'#lesson-practice':'practice','#course-files':'resources'}[url.hash])
    // An old bookmark should open the remaining practice when its activity is retired.
    if(id==='dialogue' && byId(id)<0 && practice){
      history.replaceState(null,'',urlFor(practice))
      return byId(practice.id)
    }
    return course?byId(id):Math.max(0,byId(id))
  }
  function jumpLink(i,next,compact){
    if(plan&&(i>=count||index>=count))return ''
    if(catalog && next && sequence[index]===catalog.start){
      return `<a class="advance" ${ref(course.home)}><span>${t('التالي','Next')}${compact?'':'<bdi>'+path.domainLabel+'</bdi>'}</span>${caret}</a>`
    }
    const lesson=sequence[i],text=next?t('التالي','Next'):t('السابق','Previous')
    if(!lesson)return ''
    return `<a class="${next?'advance':'backtrack'}" ${ref(lesson)}>
      ${next?'':caret}<span>${text}${compact?'':`<bdi>${format(label(lesson))}</bdi>`}</span>${next?caret:''}</a>`
  }
  const folds=new Map()
  async function render(focus){
    // Keep the learner's place in the outline on return from an activity.
    for(const section of surface.querySelectorAll('details[data-fold]')){
      folds.set(section.dataset.fold,section.open)
    }
    const v=++version
    cleanup?.();cleanup=null
    const curr=sequence[index]||course.home,isVideo=curr.kind==='video'
    const home=index===-1
    shell.classList.toggle('module-home',home)
    if(catalog){
      const shared=curr===catalog.start || curr===courseMap
      shell.classList.toggle('course-wide',shared)
      root.querySelector('.module-bar-slot').innerHTML=catalog.bar(shared?null:catalog.current)
    }
    completion.replaceChildren()
    completion.onclick=null
    refreshMenu?.(curr)
    sideOpen(false)
    const alive=()=>!retired && v===version
    const optional=curr.spec?.optional?t(' · اختياري',' · Optional'):''
    const lesson=curr.step&&course?.lessonFor(curr)
    root.querySelector('.session-support').innerHTML=lesson?course.support(lesson.entry):''
    const localSteps=lesson?lesson.items:steps
    const where=curr.step?t('النشاط ','Activity ')+(localSteps.indexOf(curr)+1)+t(' من ',' of ')+localSteps.length+optional
      :plan?opening.includes(curr)?t('مقدمة','Introduction'):archive.includes(curr)?t('للمراجعة','Review'):t('مواد مساندة','Resources')
      :index<count?t('الدرس','Lesson')+' '+(index+1)+t(' من ',' of ')+count:label(curr)
    const group=modules[curr.group]
    for(const el of root.querySelectorAll('.toc-row[data-go]')){
      if(el.dataset.go===curr.id)el.setAttribute('aria-current','page')
      else el.removeAttribute('aria-current')
    }
    const selected=archive.includes(curr)?extras.id:curr.id
    if(selected!==curr.id)menu.querySelector('[data-go="resources"]')?.setAttribute('aria-current','page')
    const chosen=menu.querySelector('[aria-current="page"]')
    if(curr.step && lessonGroup)lessonGroup.open=true
    if(chosen&&menu.clientHeight){
      const a=chosen.getBoundingClientRect(),b=menu.getBoundingClientRect()
      if(a.bottom>b.bottom-12||a.top<b.top+45)menu.scrollTop+=a.top-b.top-65
    }
    document.title=label(curr)+' | CPHQ · Tamayuz 10X'
    const language=document.querySelector('#course-header .language')
    if(language)language.href=urlFor(curr,t('en','ar'))
    if(home){
      for(const el of root.querySelectorAll('.quick-nav,.lesson-bottom,.lesson-links,.lesson-head'))el.replaceChildren()
      surface.className='lesson-surface'
      surface.innerHTML=course.render()
      for(const section of surface.querySelectorAll('details[data-fold]')){
        if(folds.has(section.dataset.fold))section.open=folds.get(section.dataset.fold)
      }
      document.title=plan.path[0][lang]+' | '+(path.course||'CPHQ')
      if(focus){window.scrollTo({top:0,behavior:'instant'});surface.querySelector('h1').focus({preventScroll:true})}
      return
    }
    const link=(i,text,style='')=>i&&i!==curr?`<a ${ref(i)} class="${style}">${text}</a>`:''
    const returning=archive.includes(curr)?extras:curr===courseMap?opening[0]:curr===study?map:steps[0]
    const utility=plan&&index>=count
    const resume=link(returning,returning===extras?t('المرفقات','Resources'):returning===map?t('خريطة الدرس','Lesson map'):returning===opening[0]?t('مقدمة الدورة','Introduction'):t('ابدأ الدرس','Start lesson'),'advance utility-link')
    root.querySelector('.quick-nav').innerHTML=utility?resume:jumpLink(index-1,false,true)+jumpLink(index+1,true,true)
    root.querySelector('.lesson-bottom').innerHTML=utility?resume:jumpLink(index-1,false,false)+jumpLink(index+1,true,false)
    const links=root.querySelector('.lesson-links')
    const introductory=opening.includes(curr)
    const separateLesson=lesson&&lesson.entry.code!==plan.code
    links.innerHTML=catalog && (curr===courseMap||curr===catalog.start)?
      link(courseMap,t('خريطة الدورة','Course map'))+link(course.home,t('افتح المجال الأول','Open module 1'))
      :plan && (introductory||separateLesson)?
      link(courseMap,t('خريطة الدورة','Course map'))+link(extras,t('المرفقات','Resources'))
      :plan?
      (curr===extras?'':link(map,t('خريطة الدرس','Lesson map')))+link(study,t('دراسة الحالة','Case study'))+link(extras,t('المرفقات','Resources'))
      :link(practice,t('أسئلة تدريبية','Practice questions'))+link(extras,t('المرفقات','Resources'))
    const displayEntry=separateLesson && lesson.entry.displayCode
      ? {...lesson.entry,code:lesson.entry.displayCode} : lesson?.entry
    const currentPart=lesson?.part||plan?.path?.[1]
    const currentPath=separateLesson?hierarchy({...plan,code:displayEntry.code,
      path:[plan.path[0],currentPart,displayEntry]},api,format):path
    const context=curr.step?currentPath.lessonLabel:plan?'':group?'<bdi>'+topic(group)+'</bdi>':''
    head.dataset.subdomain=currentPart?.code||''
    head.innerHTML=currentPath.heading(curr,where,context)
    if(focus){window.scrollTo({top:0,behavior:'instant'});head.querySelector('h1').focus({preventScroll:true})}
    surface.className='lesson-surface '+(isVideo?'lesson-film':'lesson-page')
    surface.replaceChildren()
    const tracked=course?.tracked(curr)
    function showCompletion(){
      if(!tracked||!alive())return
      const done=course.progress.done(curr)
      if(curr.kind==='practice'){
        completion.innerHTML=done?`<span class="module-done">${icon('saved')}${t('اكتمل التدريب','Practice completed')}</span>`:''
      }else{
        completion.innerHTML=`<button type="button" data-complete aria-pressed="${done}">
          ${icon(done?'saved':'empty')}${done?t('مكتمل · تراجع','Completed · Undo'):t('تحديد كمكتمل','Mark as complete')}</button>`
        completion.onclick=e=>{
          if(!e.target.closest('[data-complete]')||!alive())return
          course.progress.mark(curr,!course.progress.done(curr))
          refreshMenu(curr);showCompletion()
          completion.querySelector('button').focus({preventScroll:true})
        }
      }
    }
    if(tracked)course.progress.visit(curr)
    const activityApi=tracked?{...api,onComplete:score=>{
      if(!alive())return
      course.progress.mark(curr,true,score)
      refreshMenu(curr);showCompletion()
    }}:api
    const params={itemId:curr.id,revisionId:curr.revisionId}
    const media=(part=curr)=>request('media',{itemId:part.id,revisionId:part.revisionId,draft:false})
    try{
      if(isVideo){
        const id=new URL(location.href).searchParams.get('lesson')
        const part=curr.parts?.findIndex(p=>p.id===id)
        cleanup=mountVideo(surface,part>0?{...curr,startPart:part}:curr,activityApi,media)
        showCompletion()
        return
      }
      if(curr.kind==='practice'){
        cleanup=mountPractice(surface,activityApi,curr.set,label(curr),curr.spec)
        showCompletion()
        return
      }
      if(curr===extras){
        if(archive.length)surface.innerHTML=`<details class="review-copies"><summary>${t('للمراجعة بالعربية والإنجليزية','Bilingual review material')}</summary>${archive.map(menuItem).join('')}</details>`
        if(map)surface.insertAdjacentHTML('afterbegin','<div class="lesson-links">'+link(map,t('خريطة الدرس','Lesson map'))+'</div>')
        cleanup=mountMaterials(surface,api);return
      }
      surface.innerHTML=`<p class="book-loading" role="status">${t('جارٍ فتح الدرس…','Opening lesson…')}</p>`
      const page=await request('lesson',params)
      if(!alive())return
      if(page.format==='source'){
        // Future uploads without an authored page remain explicit, never an embedded viewer.
        surface.innerHTML=`<div class="source-action"><button type="button" class="primary" data-open-source>${t('فتح المصدر الأصلي','Open original source')}</button></div>`
        surface.querySelector('button').onclick=async e=>{
          const b=e.currentTarget
          b.disabled=true
          try{const source=await media();if(alive())location.assign(checkedURL(source.url,'get'))}
          catch(err){if(alive()){b.disabled=false;api.notify(err.message)}}
        }
        return
      }
      if(!Object.hasOwn(pages,page.format))throw new Error(t('تعذّر تحميل الدرس.','Unable to load this lesson.'))
      const reader=await pages[page.format]()
      if(!alive())return
      surface.replaceChildren()
      const sheet=document.createElement('div')
      sheet.dir='rtl';sheet.lang='ar';sheet.className='page-sheet'
      surface.append(sheet)
      const entries=curr===map?(course?.lessonFor(map).items??steps).map(i=>({...i.spec,id:i.id,url:urlFor(i)})):undefined
      cleanup=reader(sheet,page.content,entries)
      showCompletion()
    }catch(err){
      if(!alive())return
      surface.innerHTML=`<div class="page-error" role="alert"><p>${t('تعذّر فتح الدرس.','This lesson could not be opened.')}</p><button type="button" class="secondary">${t('أعد المحاولة','Try again')}</button></div>`
      surface.querySelector('button').onclick=()=>render(false)
    }
  }
  const navigate=async e=>{
    const download=e.target.closest('button[data-download-resource]')
    if(download){
      const file=state.sessionFiles?.find(f=>f.id===download.dataset.downloadResource && f.code===download.closest('[data-session]')?.dataset.session)
      if(!file||download.disabled)return
      download.disabled=true
      download.setAttribute('aria-busy','true')
      try{await api.downloadSupport(file,false)}
      catch{if(!retired)api.notify(t('تعذّر تنزيل الملف. حدّث الصفحة وحاول مجددًا.','Download failed. Refresh the page and try again.'))}
      finally{download.disabled=false;download.removeAttribute('aria-busy')}
      return
    }
    const link=e.target.closest('a[data-go]')
    if(!link||e.defaultPrevented||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||e.button!==0)return
    const pos=byId(link.dataset.go)
    if(pos===-1&&link.dataset.go!==course?.home.id)return
    e.preventDefault()
    if(pos===index){
      sideOpen(false);refreshMenu?.(sequence[index]||course.home);window.scrollTo(0,0)
      shell.querySelector('#lesson-title')?.focus({preventScroll:true})
      return
    }
    history.pushState(null,'',link.href)
    index=pos
    void render(true)
  }
  const back=()=>{index=infer();void render(true)}
  root.addEventListener('click',navigate)
  window.addEventListener('popstate',back)
  index=infer()
  void render(false)
  return ()=>{
    retired=true;version++
    cleanup?.()
    root.removeEventListener('click',navigate)
    window.removeEventListener('popstate',back)
    document.title=t('كورس CPHQ','CPHQ course')+' | Tamayuz 10X'
    root.replaceChildren()
  }
}
