import {formats,maxSupportBytes,supportKey,availableSessions,publishedFiles} from './support.mjs'

const origins = new Set(['https://tamayuz10x.com','https://www.tamayuz10x.com'])
const limit = 50 * 1024 * 1024
const uuid = /^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i
const extensions = new Map([['video/mp4','mp4'],['video/webm','webm'],['application/pdf','pdf']])
const safeTitle = (s, n) => typeof s==='string' && s.length<=n && !/[\u0000-\u001f\u007f-\u009f\u2028-\u202e\u2066-\u2069]/.test(s)
const shape=(v,keys)=>v && typeof v==='object' && !Array.isArray(v) &&
  Object.keys(v).length===keys.length && keys.every(k=>Object.hasOwn(v,k))
const keyFor = (id,rev) => 'course/'+id+'/'+rev.id+'.'+extensions.get(rev.mime)
class Problem extends Error {
  constructor(status,code){ super(code); this.status=status }
}
function check(ok,code='invalid_request',status=400){
  if(!ok)throw new Problem(status,code)
}

function verifyOutline(next,current){
  const ids=new Set(), active=new Map()
  const register=(id,prefix)=>{
    check(typeof id==='string' && id[0]===prefix && /^[im][0-9a-f]{32}$/.test(id) && !ids.has(id))
    ids.add(id)
  }
  check(shape(next,['v','modules']) && next.v===1 && Array.isArray(next.modules) && next.modules.length<=50)
  for(const m of next.modules){
    check(shape(m,['id','items','title']) && safeTitle(m.title,80) && Array.isArray(m.items) && m.items.length<=60)
    register(m.id,'m')
    let order=0
    for(const item of m.items){
      // A private working title is optional, even for quiz placeholders.
      // Published titles always come from an explicitly released file revision.
      check(shape(item,['id','kind']) ||
        (shape(item,['id','kind','title']) && safeTitle(item.title,120) && item.title.trim().length>0))
      register(item.id,'i')
      const rank=['video','reading','quiz'].indexOf(item.kind)
      check(rank>=order)
      order=rank
      active.set(item.id,m.id+item.kind)
    }
  }
  for(const m of current.outline.modules)for(const item of m.items){
    if(current.assets[item.id])check(active.get(item.id)===m.id+item.kind,'occupied',409)
  }
}

function admin(row,sessions){
  const {sessionFiles=[],...assets}=row.assets
  return {version:row.version,outline:row.outline,assets,limit,sessions,sessionFiles}
}

// A module title is snapshotted only on an explicit release within that module.
// Never derive the learner list or access from the editable outline.
function refreshModule(row,m){
  const items=m.items.flatMap(({id,kind})=>{
    const rev=row.assets[id]?.live
    return rev?[{id,kind,revisionId:rev.id,title:rev.title,size:rev.size,mime:rev.mime,...(rev.tracks?{tracks:rev.tracks}:{})}]:[]
  })
  const order=new Map(row.outline.modules.map((v,i)=>[v.id,i]))
  row.released=row.released.filter(x=>x.id!==m.id)
  if(items.length) row.released.push({id:m.id,title:m.title,items})
  row.released.sort((a,b)=>order.get(a.id)-order.get(b.id))
}

export function matchesFormat(head,tail,mime) {
  const bytes=(offset,n)=>String.fromCharCode(...head.slice(offset,offset+n))
  if(mime==='application/pdf')return bytes(0,5)==='%PDF-' && new TextDecoder().decode(tail).includes('%%EOF')
  if(mime==='video/mp4')return head.length>=12 && bytes(4,4)==='ftyp'
  return mime==='video/webm' && bytes(0,4)==='\x1a\x45\xdf\xa3' && bytes(0,Math.min(head.length,1024)).includes('webm')
}

export function createHandler(io) {
  return async request=>{
    const origin=request.headers.get('origin') || ''
    const headers=new Headers({'Cache-Control':'private, no-store','Content-Type':'application/json; charset=utf-8',
      'X-Content-Type-Options':'nosniff','Vary':'Origin'})
    const reply=(status,payload)=>new Response(JSON.stringify(payload),{status,headers})
    if(!origins.has(origin))return reply(403,{error:'origin'})
    headers.set('Access-Control-Allow-Origin',origin)
    headers.set('Access-Control-Allow-Headers','authorization, apikey, content-type, x-client-info')
    headers.set('Access-Control-Allow-Methods','POST, OPTIONS')
    if(request.method==='OPTIONS')return new Response(null,{status:204,headers})
    try{
      check(request.method==='POST','method',405)
      const auth=request.headers.get('authorization')||''
      check(/^Bearer [^\s]+$/i.test(auth),'sign_in',401)
      check(Number(request.headers.get('content-length')||0)<512000,'too_large',413)
      const user=await io.user(auth.slice(7))
      check(user && uuid.test(user.id) && user.role==='authenticated' && user.is_anonymous!==true,'sign_in',401)
      const ownerId=await io.ownerId(user)
      const owner=uuid.test(ownerId) && user.id===ownerId
      check(owner && user.email_confirmed_at && user.email,'owner_only',403)
      const input=await request.json().catch(()=>null)
      check(input && typeof input.action==='string')
      const {action,itemId,revisionId}=input
      if(action==='catalog'){
        // Omit the chapter index even for clients still using an older player.
        const modules=(await io.catalog()).map(m=>({...m,items:m.items.map(({tracks,...item})=>{
          if(!item.info)return item
          const {chapters,...info}=item.info
          return {...item,info}
        })}))
        const sessions=availableSessions(modules)
        if(!sessions.length)return reply(200,{modules,owner})
        const files=io.supportList?await io.supportList():(await io.state()).assets.sessionFiles
        const overview=modules.flatMap(m=>m.items).find(i=>i.info?.format==='map'&&!i.info?.plan)
        const source=overview && await io.lesson?.(overview.revisionId)
        const domains=source?.format==='map'?source.content?.domains:undefined
        const domain=modules.flatMap(m=>m.items).find(i=>i.info?.plan)?.info.plan.path?.[0]
        const parts=domains?.find(d=>d.en===domain?.en)?.parts
        return reply(200,{modules,owner,sessionFiles:publishedFiles(files,sessions),
          ...(Array.isArray(parts)?{domainParts:parts}:{})})
      }
      if(['practice','explain','extras','attachment'].includes(action)){
        const materials=await io.materials()
        if(action==='practice'){
          if(typeof input.set==='string' && /^practice-[1-7]-[1-9][0-9]?$/.test(input.set)){
            const questions=materials.questions?.[input.set]
            check(Array.isArray(questions)&&questions.length,'not_available',404)
            // The learner payload contains only the prompt and choices, never grading data.
            return reply(200,{questions:questions.map(({id,stem,task,choices})=>({id,stem,task,choices}))})
          }
          check(input.set==='hqp'||input.set==='a1')
          return reply(200,{questions:materials.questions?.[input.set] || []})
        }
        if(action==='explain'){
          check(typeof input.id==='string')
          const lesson=/^CPHQ-L([1-7])\.([1-9][0-9]?)-P0[1-5]$/.exec(input.id)
          if(lesson){
            const set=materials.questions?.['practice-'+lesson[1]+'-'+lesson[2]]
            check(Array.isArray(set)&&set.some(q=>q.id===input.id),'not_available',404)
          }else check(/^(HQP|A1)-[0-9]{2}$/.test(input.id))
          check(Number.isInteger(input.choice) && input.choice>=0 && input.choice<4)
          const answer=materials.answers?.[input.id]
          check(answer,'not_available',404)
          return reply(200,answer)
        }
        const files=materials.files||[]
        if(action==='extras'){
          return reply(200,{files:files.map(({id,title,en,mime,size})=>({id,title,en,mime,size}))})
        }
        const extra=files.find(f=>f.id===input.id)
        check(extra && typeof extra.path==='string' && extra.path.startsWith('course/'),'not_available',404)
        return reply(200,{url:await io.readURL(extra.path),mime:extra.mime,title:extra.title})
      }
      if(action==='lesson'){
        const modules=await io.catalog()
        const current=modules.flatMap(m=>m.items).find(i=>i.id===itemId && i.revisionId===revisionId)
        check(current?.kind==='reading' && uuid.test(revisionId),'not_available',404)
        const page=await io.lesson?.(current.revisionId)
        if(!page && !current.info?.format)return reply(200,{format:'source'})
        check(page && ['article','case','map'].includes(page.format) && page.content,'not_available',404)
        return reply(200,{format:page.format,content:page.content})
      }
      if(action==='media' && input.draft===false){
        const modules=await io.catalog()
        const item=modules.flatMap(m=>m.items).find(i=>i.id===itemId && i.revisionId===revisionId)
        check(item,'not_available',404)
        const tracks = item.tracks || {}
        const [url,posterURL,captionsURL]=await Promise.all([
          io.readURL(keyFor(item.id,{id:item.revisionId,mime:item.mime})),
          tracks.poster ? io.readURL(tracks.poster) : undefined,
          tracks.captions ? io.readURL(tracks.captions) : undefined
        ])
        const still=item.info?.still ? await io.lesson(item.revisionId) : null
        return reply(200,{url,mime:item.mime,title:item.title,posterURL,captionsURL,
          ...(still?.poster?{still:still.poster}:{})})
      }
      const row=await io.state()
      if(action==='editor')return reply(200,admin(row,availableSessions(await io.catalog())))
      if(['prepareSupport','completeSupport','publishSupport','unpublishSupport','discardSupport','downloadSupport'].includes(action)){
        const sessions=availableSessions(await io.catalog())
        const {code,id}=input
        const files=row.assets.sessionFiles||[]
        const session=sessions.some(s=>s.code===code)
        const file=files.find(f=>f.code===code && f.id===id)
        const upload=action==='prepareSupport'||action==='completeSupport'
        if(action==='downloadSupport'){
          check(file && typeof input.draft==='boolean' && (input.draft?!file.published:session&&file.published),'not_available',404)
          return reply(200,{url:await io.supportURL(supportKey(file))})
        }
        check(input.version===row.version,'conflict',409)
        if(upload){
          const {title,en='',mime,size}=input
          check(session,'not_available',404)
          check(safeTitle(title,120) && title.trim() && safeTitle(en,120))
          check(formats.has(mime),'file_type')
          check(Number.isSafeInteger(size)&&size>0&&size<=maxSupportBytes,'file_size')
          if(action==='prepareSupport'){
            const id=crypto.randomUUID()
            const path=supportKey({code,id,mime})
            return reply(200,{id,path,...await io.supportTicket(path)})
          }
          check(typeof id==='string'&&uuid.test(id)&&!files.some(f=>f.id===id))
          const record={id,code,title:title.trim(),en:en.trim(),mime,size,published:false}
          check(await io.inspectSupport(supportKey(record),size,mime),'file_type',422)
          files.push(record)
        }else{
          check(file,'not_available',404)
          if(action==='publishSupport'){
            check(session&&!file.published,'conflict',409)
            file.published=true
          }else if(action==='unpublishSupport'){
            check(file.published,'conflict',409)
            file.published=false
          }else{
            check(!file.published,'conflict',409)
            files.splice(files.indexOf(file),1)
          }
        }
        row.assets.sessionFiles=files
        const updated=await io.save(row)
        check(updated,'conflict',409)
        if(action==='discardSupport')await io.removeSupport(supportKey(file)).catch(()=>console.warn('Resource cleanup pending'))
        return reply(200,admin(updated,sessions))
      }
      let removed
      if(action==='media'){
        const rev=typeof itemId==='string' && row.assets[itemId]?.draft
        check(input.draft===true && rev && rev.id===revisionId,'not_available',404)
        return reply(200,{url:await io.readURL(keyFor(itemId,rev)),mime:rev.mime,title:rev.title})
      }
      check(input.version===row.version,'conflict',409)
      if(action==='outline'){
        verifyOutline(input.outline,row)
        row.outline=input.outline
      }else{
        const m=row.outline.modules.find(mod=>mod.items.some(item=>item.id===itemId))
        const item=m?.items.find(x=>x.id===itemId)
        check(item && item.kind!=='quiz')
        const asset=row.assets[itemId]||{}
        if(action==='prepare'||action==='complete'){
          check(!asset.draft,'draft_exists',409)
          const {title,size,mime}=input
          check(safeTitle(title,120) && title.trim().length>0)
          check(Number.isSafeInteger(size) && size>0 && size<=limit,'file_size')
          check(extensions.has(mime) && (item.kind==='reading')===(mime==='application/pdf'),'file_type')
          if(action==='prepare'){
            const id=crypto.randomUUID()
            const path=keyFor(itemId,{id,mime})
            return reply(200,{revisionId:id,path,...await io.ticket(path)})
          }
          check(typeof revisionId==='string' && uuid.test(revisionId) && revisionId!==asset.live?.id)
          const rev={id:revisionId,title:title.trim(),size,mime,createdAt:new Date().toISOString()}
          const path=keyFor(itemId,rev)
          const bytes=await io.inspect(path,size,mime)
          check(bytes && matchesFormat(bytes.head,bytes.tail,mime),'file_type',422)
          asset.draft=rev
        }else if(action==='publish'){
          check(asset.draft && asset.draft.id===revisionId,'conflict',409)
          if(asset.live)removed=keyFor(itemId,asset.live)
          asset.live=asset.draft
          delete asset.draft
        }else if(action==='unpublish'){
          check(!asset.draft && asset.live && asset.live.id===revisionId,'conflict',409)
          asset.draft=asset.live
          delete asset.live
        }else if(action==='discard'){
          check(asset.draft && asset.draft.id===revisionId,'conflict',409)
          removed=keyFor(itemId,asset.draft)
          delete asset.draft
        }else throw new Problem(400,'invalid_request')
        if(asset.live||asset.draft)row.assets[itemId]=asset
        else delete row.assets[itemId]
        if(action==='publish')refreshModule(row,m)
        if(action==='unpublish'){
          row.released=row.released.map(mod=>({...mod,items:mod.items.filter(i=>i.id!==itemId)})).filter(mod=>mod.items.length)
        }
      }
      const sessions=availableSessions(await io.catalog())
      const updated=await io.save(row)
      check(updated,'conflict',409)
      // Only retire after the new state has committed. A failed save preserves both versions.
      if(removed)await io.remove(removed).catch(()=>console.warn('CPHQ cleanup pending'))
      return reply(200,admin(updated,sessions))
    }catch(e){
      if(e instanceof Problem)return reply(e.status,{error:e.message})
      return reply(503,{error:'unavailable'})
    }
  }
}
