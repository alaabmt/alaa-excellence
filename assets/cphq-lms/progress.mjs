// Keep only activity identifiers, completion flags and aggregate practice scores.
// These local hints never select a revision outside the current authenticated outline.
const mediaKey=part=>part.id+'.'+part.revisionId
const timeline=item=>(item.parts?.length?item.parts:[item]).map(mediaKey).join('.')
const seconds=value=>Number.isFinite(Number(value))&&Number(value)>0?Number(value):0
function validScore(value){
  const {correct,total}=value||{}
  return Number.isSafeInteger(total)&&total>0&&Number.isSafeInteger(correct)&&correct>=0&&correct<=total
    ?{correct,total}:null
}

export function createProgress(viewer,items,release,storage){
  const prefix='cphq.progress.'+viewer+'.'
  const positions='cphq.position.'+viewer+'.'
  const memory=new Map()
  try{if(storage===undefined)storage=globalThis.localStorage}catch{storage=null}
  let persistent=Boolean(viewer&&storage)
  function read(key){
    if(memory.has(key))return memory.get(key)
    if(viewer)try{return storage?.getItem(key)??null}catch{persistent=false}
    return null
  }
  function write(key,value){
    if(persistent)try{storage.setItem(key,value);return}catch{persistent=false}
    memory.set(key,value)
  }

  // A split video has a single mark. Changing either part invalidates it.
  const id=item=>item.kind==='practice'
    ?[item.id,item.set,release,item.spec?.count].join('.')
    :timeline(item)
  const available=new Map(items.map(item=>[id(item),item]))
  function status(item){
    if(!item||!available.has(id(item)))return false
    try{
      const value=JSON.parse(read(prefix+id(item)))
      return value===true || (item.kind==='practice'&&validScore(value)) || false
    }catch{return false}
  }
  function mark(item,done,score){
    if(!item||!available.has(id(item)))return
    const grade=item.kind==='practice'&&validScore(score)
    write(prefix+id(item),JSON.stringify(done?(grade||true):false))
  }
  function remaining(item){
    if(!item||status(item))return 0
    if(item.kind==='reading')return seconds(item.info?.minutes)*60
    if(item.kind!=='video')return 0
    const parts=item.parts?.length?item.parts:[item]
    const total=parts.reduce((sum,p)=>sum+seconds(p.info?.duration),0)
    const bookmark=read(positions+timeline(item))
    let elapsed=seconds(bookmark)
    // Older playback positions were stored separately for each part.
    if(bookmark===null&&parts.length>1){
      let offset=0
      for(const part of parts){
        const duration=seconds(part.info?.duration)
        const local=seconds(read(positions+mediaKey(part)))
        if(local&&local<duration)elapsed=offset+local
        offset+=duration
      }
    }
    return elapsed<total?total-elapsed:total
  }
  return {
    get persistent(){return persistent},
    done:item=>Boolean(status(item)),
    mark,
    score:item=>validScore(status(item)),
    visit(item){if(item&&available.has(id(item)))write(prefix+'last',id(item))},
    last:()=>available.get(read(prefix+'last')),
    remaining
  }
}
