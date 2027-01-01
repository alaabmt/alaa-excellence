import {createProgress} from './progress.mjs?v=module6'

const normalize=s=>String(s).normalize('NFKD').replace(/[\p{M}\u0640]/gu,'').replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).trim().toLowerCase()

// Consecutive activities stay in authored order, including optional material.
// A worked example immediately before practice belongs with the review.
export function sections(steps){
  const groups=[]
  steps.forEach((item,i)=>{
    const review=item.kind==='practice'||(item.kind==='video'&&(item.spec?.group==='review'||steps[i+1]?.kind==='practice'))
    const kind=review?'review':item.kind
    if(groups.at(-1)?.kind!==kind)groups.push({kind,items:[]})
    groups.at(-1).items.push(item)
  })
  return groups
}

export function learningModule(tree,api,path,{ref,meta,format,map,domainParts=[],sessionFiles=[],owner=false}){
  const {t,viewer,icon}=api
  const {plan,opening,steps,other,tools,extras,practice,archive}=tree
  const {pair,title,label,domainLabel,subLabel,lessonLabel}=path
  const [domain,subdomain,lesson]=plan.path
  const home={id:'overview',title:t('نظرة عامة على المجال','Module overview')}
  const start=opening.find(i=>i.id===plan.open?.[0])
  const overview=opening.filter(i=>i!==start)
  const activities=[...overview,...steps]
  const separate=Boolean(plan.course?.modules?.length)
  const resources=separate?tools.filter(i=>i.info?.format!=='map'||i===map):tools
  const quizzes=steps.filter(i=>i.kind==='practice'&&i.set!=='a1')
  const required=activities.filter(i=>!i.spec?.optional)
  const track=[...opening,...steps]
  const progress=createProgress(viewer,track,map?.revisionId)
  const {done}=progress
  // Domain outcomes are authored independently of the currently published
  // activity set. A task instruction cannot stand in for a learning outcome.
  const syllabus=plan.course?.modules?.find(m=>m.code===domain.code)
  const localized=value=>value?.[t('ar','en')]
  const notice=()=>progress.persistent?t('يُحفظ تقدّمك في هذا المتصفح.','Progress is saved in this browser.'):
    t('يُحفظ تقدّمك مؤقتًا حتى تغادر الصفحة.','Progress is available only until you leave this page.')
  const groupNames={
    video:t('شرح الدرس','Video lessons'),
    reading:t('القراءات والتطبيق','Reading and application'),
    review:t('المراجعة والتدريب','Review and practice')
  }
  const kindName=i=>i.kind==='video'?t('فيديو','Video'):i.kind==='practice'?t('تدريب','Practice'):i.kind==='extras'?t('مرفقات','Resources'):t('قراءة','Reading')
  const glyph=i=>i.kind==='video'?'video':i.kind==='practice'?'quiz':i.kind==='extras'?'download':'book'
  const completed=t('مكتمل','Completed')
  const circle=(ok,symbol)=>ok?`<span class="module-tick" role="img" aria-label="${completed}">${icon('check')}</span>`:icon(symbol)
  const score=i=>{
    const s=progress.score(i)
    return s?`<bdi dir="ltr">${s.correct} / ${s.total}</bdi>`:''
  }
  function row(i){
    const finished=done(i)
    const duration=i.kind==='extras'?'':meta(i)
    const option=i.spec?.optional?`<em>${t('اختياري','Optional')}</em>`:''
    const grade=i.kind==='practice'?score(i):''
    return `<a class="module-row${finished?' is-done':''}${i.step?' step-row':''}" ${ref(i)}>
      ${circle(finished,glyph(i))}
      <span class="module-copy">${title(i)}<span class="module-meta">
        ${kindName(i)}${duration && duration!==kindName(i)?' · <bdi>'+duration+'</bdi>':''}
        ${option}${grade?' · '+t('النتيجة','Score')+' '+grade:''}
      </span></span>
      ${icon('down')}
    </a>`
  }
  const heading=(text,tag='h3')=>`<summary><${tag}>${text}</${tag}>${icon('down')}</summary>`
  const group=(name,items,opened=true,key='')=>items.length?`<details class="module-group" ${opened?'open':''} ${key?'data-fold="'+key+'"':''}>
    ${heading(name,key?'h4':'h3')}${items.map(row).join('')}</details>`:''
  // Syllabus entries name the cards. Only resolved activities make a card
  // available. Existing steps without a lesson code belong to the original map.
  const primary={entry:lesson,items:[],part:subdomain}
  const lessons=new Map([[lesson.code,primary]])
  // Additional subdomains come from this domain's syllabus, not from an
  // activity's translated title. Keep their cards out of the original path.
  const parts=new Map([[subdomain.code,subdomain]])
  for(const part of Array.isArray(domainParts)?domainParts:[]){
    const code=String(part?.topics?.[0]?.code||'').split('.')[1]
    if(!/^[A-Z]$/.test(code||'')||parts.has(code)||!part.ar||!part.en||
      !Array.isArray(part.topics)||!part.topics.every(x=>typeof x?.code==='string'&&x.code.startsWith(domain.code+'.'+code+'.')))continue
    parts.set(code,{...part,code})
  }
  for(const entry of Array.isArray(plan.upcomingLessons)?plan.upcomingLessons:[]){
    if(typeof entry?.code!=='string'||lessons.has(entry.code)||!entry.ar||!entry.en)continue
    const [domainCode,partCode,number]=entry.code.split('.')
    const part=parts.get(partCode)
    if(!part||domainCode!==domain.code||entry.code!==domainCode+'.'+partCode+'.'+number||
      !/^[1-9]\d*$/.test(number)||
      (part!==subdomain&&!part.topics.some(x=>x.code===entry.code)))continue
    lessons.set(entry.code,{entry,items:[],part})
  }
  const cardsFor=part=>Array.from(lessons.values()).filter(card=>card.part===part)
  const lessonFor=item=>lessons.get(item.spec?.lessonCode)||primary
  for(const item of steps)lessonFor(item).items.push(item)
  const materialsTitle=t('الخرائط ودراسة الحالة والمرفقات','Maps, case study and resources')
  // Both views use the same resolved activities and order. Reference material
  // belongs with the original lesson map, not the next lesson's videos.
  function lessonSections(card){
    const parts=sections(card.items).map(g=>({name:groupNames[g.kind],items:g.items}))
    if(card===primary)parts.push({name:materialsTitle,items:[...resources,extras],materials:true})
    return parts
  }
  function lessonHead({entry,items},tag){
    const n=items.length
    const number=entry===lesson?lessonLabel:t('الدرس ','Lesson ')+'<bdi dir="ltr">'+format(entry.displayCode||entry.code)+'</bdi>'
    const status=n?t(n===1?'نشاط واحد':n===2?'نشاطان':n+(n<=10?' أنشطة':' نشاطًا'),n+(n===1?' activity':' activities'))
      :t('لم يُنشر بعد','Not yet published')
    return `<${tag} class="lesson-caption">
      <span class="lesson-number"><span class="lesson-code">${number}</span>
        <span class="lesson-state">${status}</span></span>${pair(entry)}</${tag}>`
  }
  function support(entry){
    const files=sessionFiles.filter(f=>f.code===entry.code&&f.published===true)
    if(!files.length&&!owner)return ''
    const types={'application/pdf':'PDF','text/csv':'CSV',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document':'DOCX',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':'XLSX'}
    const actions=files.map(f=>{
      const size=f.size<1048576?Math.ceil(f.size/1024)+' KB':+(f.size/1048576).toFixed(1)+' MB'
      const name=t(f.title,f.en||f.title)
      return `<button type="button" data-download-resource="${format(f.id)}">
        ${icon('download')}<span><bdi dir="auto">${format(name)}</bdi>
        <small>${t('تنزيل','Download')} · <bdi dir="ltr">${types[f.mime]||''} · ${size}</bdi></small></span></button>`
    }).join('')
    return `<details class="session-kit" data-session="${format(entry.code)}">
      <summary>${icon('reading')}<span>${t('ملفات وأدوات الدرس','Session resources')}${files.length?' · '+files.length:''}</span>${icon('down')}</summary>
      <div>${actions}${owner?`<a href="/cphq-course-admin.html?lang=${t('ar','en')}&amp;session=${encodeURIComponent(entry.code)}">${icon(files.length?'edit':'plus')}${files.length?t('إدارة ملفات الدرس','Manage files'):t('إضافة ملف للدرس','Add a session file')}</a>`:''}</div>
    </details>`
  }
  function additionalParts(compact,renderCard){
    const tag=compact?'h4':'h2'
    return Array.from(parts.values()).filter(part=>part!==subdomain).map(part=>{
      const {code}=part
      const cards=cardsFor(part).filter(card=>card.items.length)
      const covered=new Set(cards.flatMap(({entry})=>[entry.code,...String(entry.displayCode||'').split(/\s*\+\s*/)]))
      const pending=part.topics.filter(x=>!covered.has(x.code))
      const planned=t('ضمن الخطة','Planned')
      return `<details class="${compact?'module-jumps':'strategy-card'}${cards.length?'':' is-planned'}" data-subdomain="${code}" data-fold="outline-${code}"${cards.length?' open':''}>
        <summary><${tag}><span class="subdomain-label">${t('المجال الفرعي','Subdomain')} <bdi dir="ltr">${format(domain.code)}.${code}</bdi></span>
          ${pair(part)}${cards.length?'':`<span class="subdomain-planned">${planned}</span>`}</${tag}>${icon('down')}</summary>
        ${cards.map(renderCard).join('')}
        ${pending.length?`<p>${cards.length?planned:t('موضوعات هذا المجال الفرعي لم تُنشر دروسها بعد.','Lessons for these topics have yet to be published.')}</p>
        <ol>${pending.map(x=>`<li><bdi dir="ltr">${format(x.code)}</bdi> · ${format(t(x.ar,x.en))}</li>`).join('')}</ol>`:''}
      </details>`
    }).join('')
  }
  function lessonCard(){
    const attachments=()=>group(materialsTitle,[...resources,extras],false,'materials')
    const card=lessonData=>{
      const {entry,items}=lessonData
      const code=format(entry.code),head=lessonHead(lessonData,'h3')
      if(!items.length)return `<div class="lesson-item pending-lesson" data-code="${code}">${head}</div>`
      const suffix=entry===lesson?'':'-'+code
      return `<details class="lesson-item" data-fold="lesson${suffix}" data-code="${code}">
        <summary>${head}${icon('down')}</summary>
        <div class="lesson-groups">
          ${lessonSections(lessonData).map((g,i)=>group(g.name,g.items,!g.materials,g.materials?'materials':'group-'+i+suffix)).join('')}
          ${support(entry)}
        </div>
      </details>`
    }
    if(!steps.length)return attachments()+additionalParts(false,card)
    return `<details class="strategy-card" data-subdomain="${format(subdomain.code)}" data-fold="subdomain" open>
      <summary><h2><span class="subdomain-label">${subLabel}</span>${pair(subdomain)}</h2>${icon('down')}</summary>
      ${cardsFor(subdomain).map(card).join('')}
      ${primary.items.length?'':attachments()}
    </details>${additionalParts(false,card)}`
  }
  function render(){
    const last=progress.last()
    const finished=required.filter(done).length
    const next=last&&last!==start&&!done(last)?last:required.find(i=>!done(i))
    const minutes=kind=>Math.ceil(activities.filter(i=>i.kind===kind).reduce((n,i)=>n+progress.remaining(i),0)/60)
    const time=(kind,ar,en,arDone,enDone)=>{
      const m=minutes(kind)
      if(m)return m+' '+t(ar,en)
      return activities.filter(i=>i.kind===kind).every(done)?t(arDone,enDone):t('الوقت غير محدد','Duration unavailable')
    }
    const outstanding=quizzes.filter(i=>!done(i))
    const remainingCount=outstanding.reduce((sum,i)=>sum+(Number(i.spec?.count)||0),0)
    const practiceSummary=outstanding.length
      ?meta({...outstanding[0],spec:{count:remainingCount}})
      :t('اكتمل التدريب','Practice completed')
    const caption=localized(syllabus?.aim)
    const objectives=Array.isArray(syllabus?.outcomes)?syllabus.outcomes.map(localized).filter(Boolean):[]
    const action=next===last?t('تابع التعلّم','Resume learning'):finished?t('النشاط التالي','Continue'):t('ابدأ المجال','Start module')
    return `<div class="module-overview">
      ${start&&!separate?`<div class="module-welcome">${row(start)}</div>`:''}
      <section class="module-panel" aria-labelledby="lesson-title">
        <div class="module-heading">
          <div class="module-eyebrow">${domainLabel}</div>
          <h1 tabindex="-1" id="lesson-title">${pair(domain)}</h1>
          <div class="module-stats">
            <span>${icon('video')}${time('video','دقيقة فيديو متبقية','min of videos left','اكتملت الفيديوهات','Videos complete')}</span>
            <span>${icon('book')}${time('reading','دقيقة قراءة متبقية','min of reading left','اكتملت القراءات','Readings complete')}</span>
            ${quizzes.length?`<span>${icon('quiz')}${practiceSummary}</span>`:''}
          </div>
          ${caption?`<p>${format(caption)}</p>`:''}
          ${objectives.length?`<details class="module-objectives">
            ${heading(t('أهداف التعلّم في هذا المجال','Module learning objectives'),'span')}
            <ul>${objectives.map(o=>`<li>${format(o)}</li>`).join('')}</ul>
          </details>`:''}
          <div class="module-progress">
            <label>${t('إنجاز الأنشطة الأساسية للمجال','Required module activities completed')}
              <bdi dir="ltr">${finished} / ${required.length}</bdi>
              <progress value="${finished}" max="${required.length||1}"></progress>
            </label>
            ${next?`<a class="module-resume" ${ref(next)}>${action}${icon('down')}</a>`:`<strong class="module-done">${icon('saved')}${t('أنهيت الأنشطة الأساسية','Required work complete')}</strong>`}
          </div>
          <small>${notice()} ${t('يشمل الوقت المتبقي الأنشطة الاختيارية.','Remaining time includes optional activities.')}</small>
        </div>
        ${overview.map(row).join('')}
        ${lessonCard()}
        ${group(t('دروس أخرى','Other lessons'),other)}
      </section>
    </div>`
  }
  const searchLabel=separate?t('ابحث في المجال','Search in module'):t('ابحث في الدورة','Search in course')
  function navigation(){
    const grade=i=>`<details class="practice-result">${heading(t('نتيجة التدريب','Practice score'),'span')}
      <p class="module-grade" data-grade="${i.id}"></p></details>`
    const jump=i=>`<a class="module-entry" ${ref(i)}>
      <span data-status="${i.id}">${circle(done(i),glyph(i))}</span><span>${title(i)}</span></a>${quizzes.includes(i)?grade(i):''}`
    const navCard=card=>card.items.length?`<details class="nav-lesson" data-code="${format(card.entry.code)}">
      <summary>${lessonHead(card,'h5')}${icon('down')}</summary>
      ${lessonSections(card).map(g=>`<details class="nav-section" ${g.materials?'':'open'}>
        ${heading(g.name,'h6')}${g.items.map(jump).join('')}
      </details>`).join('')}
      ${support(card.entry)}
    </details>`:''
    const references=separate&&primary.items.length?'':`
      ${resources.map(i=>`<a class="module-shortcut" ${ref(i)}>${icon('book')}<span>${title(i)}</span></a>`).join('')}
      <a class="module-shortcut" ${ref(extras)}>${icon('download')}${format(label(extras))}</a>`
    return `<div class="module-menu">
      ${separate?`<div class="menu-course-title">${format(path.course||'CPHQ')}</div>`:''}
      <div class="module-course">${separate?domainLabel:pair(plan.course,path.course||'CPHQ')}</div>
      <form class="module-search" role="search">
        <input type="search" dir="auto" autocomplete="off" aria-label="${searchLabel}" placeholder="${searchLabel}">
        <button type="submit" aria-label="${t('بحث','Search')}"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg></button>
      </form>
      <div class="module-results" aria-live="polite" hidden></div>
      <div class="module-menu-default">
        <details open>${heading(separate?t('مواد المجال','Module material'):t('مواد الدورة','Course material'))}
          ${start&&!separate?`<a class="module-entry" ${ref(start)}><span data-mark="start"></span><span>${title(start)}</span></a>`:''}
          <a class="module-entry" ${ref(home)}><span data-mark="domain"></span>
            <span><strong>${separate?home.title:domainLabel}</strong>${pair(domain)}</span></a>
          ${separate?overview.map(jump).join(''):''}
          ${separate&&steps.length?`<details class="module-jumps" data-subdomain="${format(subdomain.code)}" open>
            <summary><h4>${subLabel}${pair(subdomain)}</h4>${icon('down')}</summary>
            ${cardsFor(subdomain).map(navCard).join('')}
          </details>${additionalParts(true,navCard)}`:''}
        </details>
        ${!separate&&practice?grade(practice)+`<a class="module-shortcut" ${ref(practice)}>${icon('quiz')}${format(label(practice))}</a>`:''}
        ${references}
      </div>
    </div>`
  }
  function setup(menu){
    const form=menu.querySelector('.module-search'),input=form.querySelector('input')
    const results=menu.querySelector('.module-results'),links=menu.querySelector('.module-menu-default')
    const names=pair=>[pair?.ar,pair?.en,pair?.code,pair?.displayCode]
    const entries=[...(start&&!separate?[start]:[]),home,...activities,...other,...resources,extras,...archive].map(i=>{
      const words=[label(i),...names(i.spec||plan.labels?.[i.id]),kindName(i)]
      if(i===home)words.push(...[domain,subdomain].flatMap(names))
      if(i.step)words.push(...[domain,lessonFor(i).part,lessonFor(i).entry].flatMap(names))
      return [i,normalize(words.join(' '))]
    })
    function search(){
      const query=normalize(input.value)
      links.hidden=Boolean(query)
      results.hidden=!query
      const matches=query?entries.filter(([,s])=>query.split(/\s+/).every(word=>s.includes(word))).map(([i])=>i):[]
      results.innerHTML=matches.length?matches.map(i=>i===home?
        `<a class="module-entry" ${ref(home)}>${icon('modules')}<span>${pair(domain)}</span></a>`:row(i)).join(''):
        query?`<p>${t('لم نجد عنوانًا مطابقًا. جرّب كلمة أخرى.','No matching titles. Try another word.')}</p>`:''
    }
    form.onsubmit=e=>{e.preventDefault();search();(results.querySelector('a')||input).focus()}
    input.oninput=search
    let previous
    return curr=>{
      const reveal=previous!==curr||Boolean(input.value)
      previous=curr
      if(input.value){input.value='';search()}
      const current=archive.includes(curr)?extras:curr
      for(const a of links.querySelectorAll('[data-go]')){
        if(a.dataset.go===current.id)a.setAttribute('aria-current',current===curr?'page':'location')
        else a.removeAttribute('aria-current')
      }
      if(separate){
        for(const i of activities){
          const mark=links.querySelector('[data-status="'+i.id+'"]')
          mark.innerHTML=circle(done(i),glyph(i))
        }
        // Reveal the current path on entry, including a direct link or a search
        // result. A progress update must not undo the learner's own toggles.
        const active=links.querySelector('a[aria-current]')
        for(const card of links.querySelectorAll('.nav-lesson')){
          card.classList.toggle('is-current',Boolean(active&&card.contains(active)))
        }
        if(active&&reveal){
          for(let node=active.parentElement;node&&node!==links;node=node.parentElement){
            if(node.tagName==='DETAILS')node.open=true
          }
        }
      }
      if(start&&!separate)links.querySelector('[data-mark=start]').innerHTML=circle(done(start),'video')
      links.querySelector('[data-mark=domain]').innerHTML=circle(required.length&&required.every(done),'modules')
      for(const i of quizzes){
        const grade=links.querySelector('[data-grade="'+i.id+'"]')
        if(grade)grade.innerHTML=score(i)?
          t('آخر نتيجة في هذا المتصفح','Last score in this browser')+' '+score(i):
          t('ستظهر النتيجة هنا بعد إكمال التدريب.','Complete the practice to see your score here.')
      }
    }
  }
  return {home,render,navigation,setup,progress,lessonFor,support,tracked:i=>track.includes(i)}
}
