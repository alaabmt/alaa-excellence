// The outline owns availability and sequence. Presentation metadata only names
// those entries and identifies their parents, even if an intro is withdrawn.
export function hierarchy(plan,{t,escape},format){
  const [domain,subdomain,lesson]=Array.isArray(plan?.path)?plan.path:[]
  const complete=lesson?.code===plan?.code && [domain,subdomain,lesson].every(v=>v?.code && v.ar && v.en)
  const ar=t(true,false)
  const primary=ar?'ar':'en',secondary=ar?'en':'ar'
  const names=item=>item.spec || plan?.labels?.[item.id]
  const label=item=>names(item)?.[primary] || item.info?.label || item.title
  const text=(value,lang,cls)=>`<bdi class="${cls}" lang="${lang}" dir="${lang==='ar'?'rtl':'ltr'}">${format(value)}</bdi>`
  function pair(data,fallback=''){
    if(!data?.[primary] || !data?.[secondary])return `<bdi dir="auto">${format(data?.[primary]||fallback)}</bdi>`
    return text(data[primary],primary,'path-name')+text(data[secondary],secondary,'path-translation')
  }
  const title=item=>pair(names(item),label(item))
  const level=(name,code)=>name+' <bdi dir="ltr">'+escape(code)+'</bdi>'
  const domainLabel=complete?level(t('المجال','Domain'),domain.code):''
  const subLabel=complete?level(t('المجال الفرعي','Subdomain'),domain.code+'.'+subdomain.code):''
  const lessonLabel=plan?level(t('الدرس','Lesson'),plan.code):''
  const course=plan?.course?.[primary]
  const atStart=item=>item.id===plan?.open?.[0]
  const inDomain=item=>item.id===plan?.open?.[1]
  function contents({opening,steps},row,section){
    if(!complete)return section(t('المقدمات','Introductions'),opening)+section(lessonLabel,steps)
    const optional=steps.filter(s=>s.spec.optional).length
    const counts=t('الأنشطة الأساسية','Required')+' '+(steps.length-optional)+' · '+t('الاختيارية','Optional')+' '+optional
    return `<div class="course-start">${opening.filter(atStart).map(row).join('')}</div>
      <section class="path-domain">
        <h3><span class="path-level">${domainLabel}</span>${pair(domain)}</h3>
        ${opening.filter(i=>!atStart(i)).map(row).join('')}
        ${steps.length?`<section class="path-subdomain">
          <h4><span class="path-level">${subLabel}</span>${pair(subdomain)}</h4>
          <details open class="path-lesson">
            <summary><h5><span class="path-level">${lessonLabel}</span>${pair(lesson)}
              <span class="path-counts">${counts}</span></h5></summary>
            <div class="path-steps">${steps.map(row).join('')}</div>
          </details>
        </section>`:''}
      </section>`
  }
  function heading(item,where,context){
    const activity=complete && item.step
    const overview=complete && inDomain(item)
    const caption=names(item)?.[ar?'text':'textEn']
    const h1=`<h1 tabindex="-1" id="lesson-title"${activity?' aria-describedby="current-activity"':''}>${activity?pair(lesson):title(item)}</h1>`
    let trail=`<span>${escape(where)}</span>${context}`
    if(activity){
      trail=`<span>${domainLabel}</span><span>${subLabel}<bdi class="path-topic"> · ${format(subdomain[primary])}</bdi></span><span>${lessonLabel}</span>`
    }else if(overview)trail=pair(domain)
    else if(complete && atStart(item))trail=format(course||'CPHQ')
    const subtitle=activity?`<div class="current-activity" id="current-activity">
        <span class="activity-position">${escape(where)}</span><h2>${title(item)}</h2>
      </div>`:''
    return `<div class="lesson-context${overview?' domain-heading':complete && atStart(item)?' course-heading':''}">${trail}</div>
      ${h1}${subtitle}${caption?`<p class="lesson-objective">${format(caption)}</p>`:''}`
  }
  return {title,label,contents,heading,course,pair,complete,domainLabel,subLabel,lessonLabel}
}
