// Render private data read from the current lesson. No markup is accepted from the server.
const element=(tag,cls,text)=>{
  const node=document.createElement(tag)
  if(cls)node.className=cls
  if(text)node.textContent=text
  return node
}
function latin(text,cls='tm-en'){
  const item=element('bdi',cls,text)
  item.dir='ltr'
  if(cls==='tm-en')item.lang='en'
  return item
}
function pair(data){
  const box=element('span','tm-pair')
  box.append(element('strong','tm-ar',data.ar),latin(data.en))
  return box
}
const glyphs={
  screen:'M3 3h18v14H3z M8 21h8 M10 7l5 3-5 3z',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  chart:'M4 20v-4 M9 20V9 M14 20V5 M19 20V2',
  play:'M10 8l6 4-6 4z M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
  list:'M10 5h10 M10 12h10 M10 19h10 M3 5l1 1 2-3 M3 12l1 1 2-3 M3 19l1 1 2-3',
  retry:'M3 10a9 9 0 1 1 1 7 M3 5v5h5 M9 13l2 2 5-6',
  expand:'M6 9l6 6 6-6',
  search:'M17 17l5 5 M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0'
}
function symbol(name){
  const ns='http://www.w3.org/2000/svg'
  const svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path')
  svg.setAttribute('viewBox','0 0 24 24')
  svg.setAttribute('aria-hidden','true')
  path.setAttribute('d',glyphs[name]||glyphs.book)
  svg.append(path)
  return svg
}
const normalize=value=>String(value).normalize('NFKC').toLowerCase()
  .replace(/[\u0640\u064b-\u065f\u0670]/g,'').replace(/[أإآٱ]/g,'ا')
  .replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632))
  .replace(/\s+/g,' ').trim()
function syllabus(root,data){
  const tools=element('div','tm-tools')
  const field=element('label','tm-search')
  const input=element('input')
  input.type='search'
  input.placeholder='ابحث عن موضوع أو مصطلح أو رمز'
  input.setAttribute('aria-label',input.placeholder)
  input.dir='auto'
  input.autocomplete='off'
  field.append(symbol('search'),input)
  const toggle=element('button','tm-expand','فتح جميع المجالات')
  toggle.type='button'
  tools.append(field,toggle)
  const message=element('p','tm-status')
  message.setAttribute('role','status')
  const list=element('div','tm-domains')
  root.append(element('p','tm-intro',data.intro),tools,message,list)
  let openBeforeSearch
  const panels=data.domains.map((domain,index)=>{
    const section=element('details','tm-domain')
    const heading=element('summary')
    heading.append(latin(String(index+1).padStart(2,'0'),'tm-num'),pair(domain),symbol('expand'))
    section.append(heading)
    const groups=domain.parts.map(part=>{
      const group=element('div','tm-group')
      if(part.ar){
        const h=element('h3','tm-part')
        h.append(pair(part))
        group.append(h)
      }
      const items=element('ul','tm-items')
      const makeTopic=(topic,parent)=>{
        const item=element('li','tm-topic')
        const row=element('div','tm-line')
        row.append(latin(topic.code,'tm-code'),pair(topic))
        item.append(row)
        parent.append(item)
        let children=[]
        if(topic.children?.length){
          const sub=element('ul','tm-items tm-children')
          children=topic.children.map(entry=>makeTopic(entry,sub))
          item.append(sub)
        }
        const haystack=normalize([topic.code,topic.ar,topic.en].join(' '))
        return query=>{
          const pass=!query||haystack.includes(query)
          const subCount=children.reduce((n,filter)=>n+filter(pass?'':query),0)
          item.hidden=!pass&&!subCount
          return (pass?1:0)+subCount
        }
      }
      const filters=part.topics.map(topic=>makeTopic(topic,items))
      group.append(items)
      section.append(group)
      const title=normalize([part.ar,part.en].join(' '))
      return query=>{
        const match=title.includes(query)
        const count=filters.reduce((n,filter)=>n+filter(match?'':query),0)
        group.hidden=!count
        return count
      }
    })
    list.append(section)
    const title=normalize([domain.ar,domain.en].join(' '))
    return {section, filter(query){
      const match=title.includes(query)
      const count=groups.reduce((n,filter)=>n+filter(match?'':query),0)
      section.hidden=!count
      return count
    }}
  })
  function updateLabel(){
    const all=panels.every(panel=>panel.section.open)
    toggle.textContent=all?'طيّ جميع المجالات':'فتح جميع المجالات'
  }
  for(const {section} of panels)section.addEventListener('toggle',updateLabel)
  toggle.onclick=()=>{
    const expand=panels.some(panel=>!panel.section.open)
    for(const {section} of panels)section.open=expand
    updateLabel()
  }
  message.hidden=true
  input.oninput=()=>{
    const query=normalize(input.value)
    if(query&&!openBeforeSearch)openBeforeSearch=panels.map(p=>p.section.open)
    let count=0
    panels.forEach(({section,filter},i)=>{
      count+=filter(query)
      if(query)section.open=!section.hidden
      else if(openBeforeSearch)section.open=openBeforeSearch[i]
    })
    if(!query)openBeforeSearch=null
    message.hidden=!query
    toggle.hidden=Boolean(query)
    message.textContent=!query?'':count?'عدد النتائج المطابقة '+count:'لم نجد هذا الموضوع. جرّب كلمة أقصر أو امسح البحث لعرض المجالات.'
    updateLabel()
  }
}
function lesson(root,data,activities){
  const trail=element('ol','tm-path')
  trail.setAttribute('aria-label','موقع الدرس في الدورة')
  for(const part of data.path){
    const row=element('li')
    row.append(latin(part.code,'tm-code'),pair(part))
    trail.append(row)
  }
  const steps=element('ol','tm-steps')
  steps.setAttribute('aria-label','خطوات الدرس')
  const stepsToShow=activities?.length?activities:data.steps
  for(const step of stepsToShow){
    const row=element('li','tm-step')
    const icon=element('span','tm-mark')
    icon.append(symbol(step.icon))
    const body=element('div','tm-main')
    const title=element('h3')
    if(step.url){
      const link=element('a','tm-jump')
      link.href=step.url
      link.dataset.go=step.id
      link.append(pair(step))
      title.append(link)
      if(step.optional)body.append(element('span','tm-tag','اختياري'))
    }else title.append(pair(step))
    body.append(title,element('p','',step.text))
    if(step.focus){
      const meta=element('div','tm-meta')
      meta.append(latin(step.focus,'tm-label'),latin(step.duration,'tm-label'))
      body.append(meta)
    }
    row.append(icon,body)
    if(step.aside){
      const aside=element('div','tm-extra')
      aside.append(element('span','tm-tag',step.aside.tag),pair(step.aside),element('p','',step.aside.text))
      row.append(aside)
    }
    steps.append(row)
  }
  root.append(trail,steps)
}
export function mountMap(root,data,activities){
  const page=element('div','tx-map')
  page.lang='ar'
  page.dir='rtl'
  if(data.type==='course-map')syllabus(page,data)
  else if(data.type==='lesson-map')lesson(page,data,activities)
  else throw new Error('Unknown reading format')
  const source=element('div','tm-source')
  if(data.credit)source.append(element('strong','',data.credit))
  if(data.source)source.append(latin(data.source))
  page.append(source)
  root.replaceChildren(page)
  return ()=>page.remove()
}
