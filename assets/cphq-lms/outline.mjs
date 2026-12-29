// Resolve the author's plan against the current release only. A plan cannot
// create a media URL, restore a withdrawn revision, or select a draft.
export function outline(modules,t){
  const all=modules.flatMap((m,group)=>m.items.map(i=>({...i,group})))
  const available=new Map(all.map(i=>[i.id,i]))
  const plan=all.find(i=>i.info?.plan?.steps)?.info.plan
  const extras={id:'resources',kind:'extras',title:t('التسجيلات والمواد المرفقة','Audio and resources')}
  if(!plan){
    const practice={id:'practice',kind:'practice',title:t('التدريب والحوار','Practice and dialogue')}
    return {sequence:[...all,practice,extras],steps:[],opening:[],tools:[],archive:[],other:[],practice,extras}
  }
  function take(ids=[]){
    const result=[]
    for(const key of ids){
      const item=available.get(key)
      if(item){result.push(item);available.delete(key)}
    }
    return result
  }
  const opening=take(plan.open)
  const steps=[]
  for(const spec of plan.steps){
    const parts=take(spec.items)
    const fixedSet=['hqp','a1'].includes(spec.set)
    if(!parts.length&&!fixedSet)continue
    const item=parts[0] || {id:spec.set==='hqp'?'practice':'dialogue',kind:'practice',set:spec.set}
    const duration=parts.reduce((n,part)=>n+(part.info?.duration||0),0)
    const label=item.kind==='practice'?t(spec.ar,spec.en):spec.ar
    steps.push({...item,info:{...item.info,label,duration},spec,step:steps.length+1,
      ...(parts.length>1?{parts}:{})})
  }
  const tools=take(plan.tools),archive=take(plan.archive),other=[...available.values()]
  const sequence=[...opening,...steps,...other,...tools,extras,...archive]
  return {plan,sequence,opening,steps,tools,archive,other,practice:steps.find(i=>i.set==='hqp'),extras}
}
