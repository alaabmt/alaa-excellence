import {mountVideo,clock} from './watch.mjs?v=lesson1'
import {checkedURL} from './transfer.mjs'
import {mountPractice} from './practice.mjs?v=owner3'
import {mountMaterials} from './materials.mjs?v=lesson1'

const pages={
  article:async()=> (await import('./article.mjs?v=lesson1')).mountArticle,
  case:async()=> (await import('./case.mjs?v=lesson1')).mountCase,
  map:async()=> (await import('./maps.mjs?v=lesson1')).mountMap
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
  const sequence=modules.flatMap((m,group)=>m.items.map(i=>({...i,group})))
  const count=sequence.length
  const practice={id:'practice',kind:'practice',title:t('التدريب والحوار','Practice and dialogue')}
  const extras={id:'resources',kind:'extras',title:t('التسجيلات والمواد المرفقة','Audio and resources')}
  sequence.push(practice,extras)
  const urlFor=(item,l=lang)=>'/cphq-course.html?lang='+l+'&lesson='+encodeURIComponent(item.id)
  const label=item=>item.info?.label || item.title
  const title=item=>escape(arabicTitle(label(item)))
  const ref=item=>` data-go="${item.id}" href="${escape(urlFor(item))}"`
  const meta=item=>item.kind==='video' ? (item.info?.duration ? clock(item.info.duration) : t('فيديو','Video')) :
    item.info?.minutes ? item.info.minutes+t(' د',' min') : t('قراءة','Reading')
  const menuItem=item=>`<a class="toc-row" data-resource="${item.id}" ${ref(item)}>
    ${icon(item.kind==='video'?'video':'book')}<bdi>${title(item)}</bdi><small dir="auto">${meta(item)}</small></a>`
  const topic=m=>escape(m.title||t('دروس الدورة','Course lessons'))
  root.innerHTML=`<div class="lesson-shell">
    <nav class="lesson-top" aria-label="${t('التنقل بين الدروس','Lesson navigation')}">
      <button type="button" id="contents-toggle" aria-controls="course-index" aria-expanded="false">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12"/></svg>
        ${t('محتوى الدورة','Contents')}</button>
      <div class="wide-kicker">CPHQ</div>
      <div class="quick-nav"></div>
    </nav>
    <div class="lesson-body">
      <nav id="course-index" class="toc" aria-label="${t('محتوى الدورة','Contents')}">
        <div class="toc-head"><h2>${t('محتوى الدورة','Contents')}</h2><button type="button" data-refresh aria-label="${t('تحديث الدروس','Refresh course')}" title="${t('تحديث الدروس','Refresh course')}">↻</button></div>
        ${modules.map(m=>`<div class="toc-group"><h3><bdi>${topic(m)}</bdi></h3>${m.items.map(menuItem).join('')}</div>`).join('')}
        <div class="toc-more">${[practice,extras].map(i=>`<a class="toc-row" ${ref(i)}>${icon(i===practice?'quiz':'download')}<span>${title(i)}</span></a>`).join('')}</div>
      </nav>
      <div class="lesson-stage">
        <div class="lesson-head"></div>
        <div class="lesson-surface"></div>
        <nav class="lesson-bottom" aria-label="${t('متابعة الدورة','Continue course')}"></nav>
        <div class="lesson-links"><a ${ref(practice)}>${icon('quiz')}${t('التدريب والحوار','Practice')}</a><a ${ref(extras)}>${icon('download')}${t('المرفقات','Resources')}</a></div>
      </div>
    </div>
  </div>`
  const menu=root.querySelector('#course-index'), toggle=root.querySelector('#contents-toggle')
  const surface=root.querySelector('.lesson-surface')
  const head=root.querySelector('.lesson-head')
  const sideOpen=b=>{menu.classList.toggle('is-open',b);toggle.setAttribute('aria-expanded',String(b))}
  toggle.onclick=()=>{sideOpen(!menu.classList.contains('is-open'))}
  root.querySelector('[data-refresh]').onclick=()=>api.reload()
  const infer=()=>{
    const url=new URL(location.href)
    const id=url.searchParams.get('lesson')||({'#lesson-practice':'practice','#course-files':'resources'}[url.hash])
    return Math.max(0,sequence.findIndex(m=>m.id===id))
  }
  function jumpLink(i,next,compact){
    const lesson=sequence[i],text=next?t('التالي','Next'):t('السابق','Previous')
    if(!lesson)return ''
    return `<a class="${next?'advance':'backtrack'}" ${ref(lesson)}>
      ${next?'':caret}<span>${text}${compact?'':`<bdi>${title(lesson)}</bdi>`}</span>${next?caret:''}</a>`
  }
  async function render(focus){
    const v=++version
    cleanup?.();cleanup=null
    const curr=sequence[index],isVideo=curr.kind==='video'
    sideOpen(false)
    const alive=()=>!retired && v===version
    const where=index<count?t('الدرس','Lesson')+' '+(index+1)+t(' من ',' of ')+count:label(curr)
    const group=modules[curr.group]
    for(const el of root.querySelectorAll('.toc-row[data-go]')){
      if(el.dataset.go===curr.id)el.setAttribute('aria-current','page')
      else el.removeAttribute('aria-current')
    }
    const chosen=menu.querySelector('[aria-current="page"]')
    if(chosen&&menu.clientHeight){
      const a=chosen.getBoundingClientRect(),b=menu.getBoundingClientRect()
      if(a.bottom>b.bottom-12||a.top<b.top+45)menu.scrollTop+=a.top-b.top-65
    }
    document.title=label(curr)+' | CPHQ · Tamayuz 10X'
    const language=document.querySelector('#course-header .language')
    if(language)language.href=urlFor(curr,t('en','ar'))
    root.querySelector('.quick-nav').innerHTML=jumpLink(index-1,false,true)+jumpLink(index+1,true,true)
    root.querySelector('.lesson-bottom').innerHTML=jumpLink(index-1,false,false)+jumpLink(index+1,true,false)
    head.innerHTML=`<div class="lesson-context"><span>${escape(where)}</span>${group?`<bdi>${topic(group)}</bdi>`:''}</div>
      <h1 tabindex="-1" id="lesson-title" dir="auto">${title(curr)}</h1>`
    if(focus){window.scrollTo({top:0,behavior:'instant'});head.querySelector('h1').focus({preventScroll:true})}
    surface.className='lesson-surface '+(isVideo?'lesson-film':'lesson-page')
    surface.replaceChildren()
    const params={itemId:curr.id,revisionId:curr.revisionId}
    const media=()=>request('media',{...params,draft:false})
    try{
      if(isVideo){cleanup=mountVideo(surface,curr,api,media);return}
      if(curr===practice){cleanup=mountPractice(surface,api);return}
      if(curr===extras){cleanup=mountMaterials(surface,api);return}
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
      cleanup=reader(sheet,page.content)
    }catch(err){
      if(!alive())return
      surface.innerHTML=`<div class="page-error" role="alert"><p>${t('تعذّر فتح الدرس.','This lesson could not be opened.')}</p><button type="button" class="secondary">${t('أعد المحاولة','Try again')}</button></div>`
      surface.querySelector('button').onclick=()=>render(false)
    }
  }
  const navigate=e=>{
    const link=e.target.closest('a[data-go]')
    if(!link||e.defaultPrevented||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||e.button!==0)return
    const pos=sequence.findIndex(el=>el.id===link.dataset.go)
    if(pos===-1)return
    e.preventDefault()
    if(pos===index){sideOpen(false);window.scrollTo(0,0);return}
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
