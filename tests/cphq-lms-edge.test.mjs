// Run with node --test tests/cphq-lms-edge.test.mjs. No credentials, network or real course assets.
import test from 'node:test'
import {hierarchy} from '../assets/cphq-lms/hierarchy.mjs'
import {outline,practiceCount} from '../assets/cphq-lms/outline.mjs'
import './cphq-private-access.test.mjs'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createHandler } from '../supabase/functions/cphq-lms/handler.mjs'
import { initial, change, valid } from '../assets/cphq-lms/model.mjs'

const id = n => 'i' + String(n).padStart(32,'0')
const mod = n => 'm' + String(n).padStart(32,'0')
const ownerId = '11111111-1111-4111-8111-111111111111'
const learnerId = '22222222-2222-4222-8222-222222222222'
const origin = 'https://tamayuz10x.com'
const mp4 = {itemId:id(1),title:'A',size:3000,mime:'video/mp4'}
const pdf = {itemId:id(2),title:'B',size:2000,mime:'application/pdf'}
const enc = s => new TextEncoder().encode(s)
const signatures = {
  'video/mp4':{head:enc('0000ftypisom')},
  'video/webm':{head:Uint8Array.of(26,69,223,163,...enc('webm'))},
  'application/pdf':{head:enc('%PDF-'),tail:enc('%%EOF')}
}

function fixture() {
  const db={version:1,assets:{},released:[],outline:{v:1,modules:[
    {id:mod(1),title:'M',items:[{id:id(1),kind:'video'},{id:id(2),kind:'reading'},{id:id(3),kind:'quiz'}]},
    {id:mod(2),title:'N',items:[{id:id(4),kind:'video'}]}
  ]}}
  const storage = new Map(), operations=[]
  const io={
    async ownerId(){return ownerId},
    async user(token){
      const user={id:learnerId,role:'authenticated',email:'fixture@example.org',email_confirmed_at:'2026-01-01T00:00:00Z',user_metadata:{owner:true}}
      return ({admin:{...user,id:ownerId},student:user,anonymous:{...user,is_anonymous:true},
        signup:{...user,role:'anon'}})[token]
    },
    async state(){operations.push('state');return structuredClone(db)},
    async catalog(){operations.push('catalog');return structuredClone(db.released)},
    async ticket(path){operations.push('ticket');return {uploadURL:'https://storage.invalid/'+path}},
    async inspect(path,size,mime){
      const object=storage.get(path)
      return object?.size===size && object.mime===mime ? object.signature : null
    },
    async readURL(path){operations.push('read');return 'https://storage.invalid/'+path},
    async remove(path){operations.push('remove');storage.delete(path)},
    async save(row){
      if(row.version!==db.version)return null
      operations.push('save')
      Object.assign(db,structuredClone(row),{version:row.version+1})
      return structuredClone(db)
    }
  }
  const handler=createHandler(io)
  async function call(action,input={},status=200,token='admin'){
    const r=await handler(new Request('https://edge.invalid/',{method:'POST',
      headers:{origin,...(token?{authorization:'Bearer '+token}:{})},
      body:JSON.stringify({version:db.version,action,...input})}))
    const result=await r.json()
    assert.equal(r.status,status,action+' '+JSON.stringify(result))
    assert.equal(r.headers.get('cache-control'),'private, no-store')
    return result
  }
  async function upload(meta){
    const {revisionId,path}=await call('prepare',meta)
    storage.set(path,{...meta,signature:signatures[meta.mime]})
    const ref={itemId:meta.itemId,revisionId}
    await call('complete',{...meta,...ref})
    return {ref,path}
  }
  return {db,io,operations,storage,handler,call,upload,catalog:()=>call('catalog',{},200,'admin')}
}

test('preflight has no database side effects and only trusted origins enter',async()=>{
  const {handler,operations}=fixture()
  for(const allowed of [origin,'https://www.tamayuz10x.com']){
    const response=await handler(new Request('https://edge.invalid/',{method:'OPTIONS',headers:{origin:allowed}}))
    assert.equal(response.status,204)
    assert.equal(response.headers.get('access-control-allow-origin'),allowed)
  }
  const denied=await handler(new Request('https://edge.invalid/',{method:'OPTIONS',headers:{origin:'https://other.invalid'}}))
  assert.equal(denied.status,403)
  assert(!denied.headers.has('access-control-allow-origin'))
  assert.deepEqual(operations,[])
})

test('signed out, pending signup and anonymous sessions cannot see even the catalog',async()=>{
  const {call,operations}=fixture()
  for(const token of ['','expired','signup','anonymous'])await call('catalog',{},401,token)
  assert.deepEqual(operations,[])
})

test('registered learners cannot use any authoring action, regardless of metadata',async()=>{
  const {io,call,catalog,operations}=fixture()
  for(const action of ['editor','outline','prepare','complete','publish','unpublish','discard','media']){
    await call(action,{draft:true,owner:true},403,'student')
  }
  io.ownerId=async()=>''
  await call('editor',{},403)
  assert.deepEqual(operations,[])
  await call('catalog',{},403,'student')
  await call('catalog',{},403,'admin')
  assert.deepEqual(operations,[])
})

test('private draft → explicit release → withdrawal, with a sibling PDF kept private',async()=>{
  const {call,upload,catalog,operations}=fixture()
  const {ref,path}=await upload(mp4)
  const sibling=await upload(pdf)
  assert.deepEqual(await catalog(),{modules:[],owner:true})
  await call('media',{...ref,draft:false},404,'admin')
  await call('media',{...ref,draft:true},403,'student')
  assert(!operations.includes('read'))
  assert((await call('media',{...ref,draft:true})).url.endsWith(path))
  await call('publish',ref)
  assert.deepEqual(await catalog(),{owner:true,modules:[{id:mod(1),title:'M',items:[
    {id:mp4.itemId,kind:'video',revisionId:ref.revisionId,title:'A',size:mp4.size,mime:mp4.mime}
  ]}]})
  await call('catalog',{},403,'student')
  await call('media',{...ref,draft:false},403,'student')
  assert((await call('media',{...ref,draft:false},200,'admin')).url.endsWith(path))
  await call('media',{...sibling.ref,draft:false},404,'admin')
  assert((await call('media',{...sibling.ref,draft:true})).url.endsWith('.pdf'))
  await call('unpublish',ref)
  assert.deepEqual((await catalog()).modules,[])
  await call('media',{...ref,draft:false},404,'admin')
  assert.equal((await call('editor')).assets[id(1)].draft.id,ref.revisionId)
})

test('replacement keeps previous release until a successful version-checked save',async()=>{
  const {db,io,storage,operations,upload,call,catalog}=fixture()
  const first=await upload(mp4)
  await call('publish',first.ref)
  const next=await upload({...mp4,title:'C',mime:'video/webm'})
  await call('unpublish',first.ref,409)
  await call('prepare',mp4,409)
  await call('publish',{...next.ref,version:db.version-1},409)
  const save=io.save
  io.save=async row=>{db.version++;return save(row)}
  await call('publish',next.ref,409)
  assert(storage.has(first.path)&&storage.has(next.path))
  assert.equal((await catalog()).modules[0].items[0].title,'A')
  io.save=save
  await call('publish',next.ref)
  assert.deepEqual(operations.slice(-2),['save','remove'])
  assert(!storage.has(first.path)&&storage.has(next.path))
  assert.equal((await catalog()).modules[0].items[0].title,'C')
  await call('media',{...first.ref,draft:false},404,'admin')
  await call('unpublish',next.ref)
  await call('discard',next.ref)
  assert.equal(storage.size,0)
})

test('upload type, size and storage signatures checked before attachment',async()=>{
  const {call,storage,db}=fixture()
  for(const invalid of [{size:0},{size:50*1024*1024+1},{mime:'text/html'},{mime:pdf.mime},{title:' '},{itemId:id(3)}]){
    await call('prepare',{...mp4,...invalid},400)
  }
  const {revisionId,path}=await call('prepare',pdf)
  const complete={...pdf,revisionId}
  await call('complete',complete,422)
  storage.set(path,{...pdf,signature:signatures[pdf.mime]})
  await call('complete',{...complete,size:99},422)
  storage.set(path,{...pdf,signature:{head:enc('%PDF-'),tail:enc('')}})
  await call('complete',complete,422)
  assert.deepEqual(db.assets,{})
  assert.equal(db.version,1)
})

test('module moves preserve IDs, protect occupied slots and keep edits out of the catalog',async()=>{
  const {db,upload,call,catalog}=fixture()
  const {ref}=await upload(pdf)
  await call('publish',ref)
  const previous=await catalog()
  const outline=structuredClone(db.outline)
  outline.modules.reverse()
  outline.modules[1].title='Changed'
  await call('outline',{outline})
  assert.deepEqual(await catalog(),previous)
  assert.equal(db.assets[id(2)].live.id,ref.revisionId)
  outline.modules[1].items.splice(1,1)
  await call('outline',{outline},409)
})

test('editing a planned title keeps its ID, supports undo, and never duplicates the title',()=>{
  const original=initial()
  const {id:mid,items}=original.modules[0]
  const iid=items[0].id
  const rename=(data,title)=>change(data,{type:'renameItem',mid,iid,title})
  const edited=rename(original,'  QA <draft> & مسوّدة  ')
  assert(valid(JSON.parse(JSON.stringify(edited))))
  const moved=change(edited,{type:'moveItem',mid,iid,by:1})
  assert.equal(moved.modules[0].items[1].id,iid)
  assert.equal(moved.modules[0].items[1].title,'QA <draft> & مسوّدة')
  const copy=change(edited,{type:'duplicateModule',mid})
  assert(!copy.modules[1].items.some(x=>x.title))
  assert.deepEqual(rename(edited,'   '),original)
  assert.equal(rename(original,'x'.repeat(120)).modules[0].items[0].title.length,120)
  for(const title of [42,'x'.repeat(121),'a\nb','\u202e'])assert.throws(()=>rename(original,title))
})

test('private video, reading and quiz titles never reach a learner or authorize media',async()=>{
  const {call,catalog,db,upload,operations}=fixture()
  const outline=structuredClone(db.outline)
  for(const slot of outline.modules[0].items)slot.title='Private '+slot.kind
  await call('outline',{outline},403,'student')
  await call('outline',{outline})
  assert.deepEqual((await call('editor')).outline,outline)
  assert.deepEqual(db.assets,{})
  assert.deepEqual((await catalog()).modules,[])
  await call('media',{itemId:id(1),draft:false},404,'admin')
  await call('publish',{itemId:id(1)},409)
  assert(!operations.includes('ticket')&&!operations.includes('read'))
  const {ref}=await upload(mp4)
  await call('publish',ref)
  const snapshot=await catalog()
  assert.equal(snapshot.modules[0].items.length,1)
  assert.equal(snapshot.modules[0].items[0].title,mp4.title)
  assert(!JSON.stringify(snapshot).includes('Private'))
  outline.modules[0].items[0].title='Changed privately'
  await call('outline',{outline})
  assert.deepEqual(await catalog(),snapshot)
})

test('invalid, duplicated, overflowing and out-of-order structures never commit',async()=>{
  const {db,call}=fixture()
  for (const edit of [
    o=>o.modules.push(o.modules[0]),
    o=>o.modules[0].items.reverse(),
    o=>o.modules[0].items[0].url='unexpected',
    o=>o.modules[0].items[0].title='a'.repeat(121),
    o=>o.modules[0].items[1].title='  ',
    o=>o.modules[0].items[2].title='\u202e',
    o=>o.modules[0].items[2].title={},
    o=>Object.assign(o.modules[0].items[0],{title:'QA',content:'unexpected'}),
    o=>o.modules[0].title='a'.repeat(81),
    o=>o.modules=Array.from({length:51},(_,i)=>({id:mod(i),title:'',items:[]})),
    o=>o.modules[0].items=Array.from({length:61},(_,i)=>({id:id(i+10),kind:'video'}))
  ]){
    const outline=structuredClone(db.outline)
    edit(outline)
    await call('outline',{outline},400)
  }
  assert.equal(db.version,1)
})

test('production adapter is scoped to the course without question bank or attempt operations',async()=>{
  const src=await readFile(new URL('../supabase/functions/cphq-lms/index.ts',import.meta.url),'utf8')
  assert.match(src,/db\.from\(['"]cphq_lms_state['"]\)/)
  assert.doesNotMatch(src,/cphq_(?:questions|attempts|entitlements|guest)|\.rpc\(|cphq-(?:guest|practice)/)
})

test('An authored lesson counts activities once and keeps tools and old readings off the path', () => {
  const steps = [
    {items:['part1','part2'], ar:'Video'},
    {items:['optional'], ar:'Example', optional:true},
    {items:['reading'], ar:'Article'},
    {items:['review'], ar:'Review', optional:true},
    {items:['role'], ar:'Role', optional:true},
    {items:['clinic'], ar:'Workshop'},
    {items:[],set:'hqp',ar:'Practice'},
    {items:[],set:'a1',ar:'Conversation',optional:true},
    {items:['unpublished'], ar:'No access'}
  ]
  const plan = {steps,open:['intro'],tools:['map','case'],archive:['earlier','copy']}
  const items = ['intro','part1','part2','optional','clinic','map','reading','review','role','case','earlier','copy']
    .map(id=>({id,info:id==='map'?{plan}:{duration:5}}))
  const resolved = outline([{items}],ar=>ar)
  assert.deepEqual(resolved.steps.map(i=>i.id),['part1','optional','reading','review','role','clinic','practice','dialogue'])
  assert.deepEqual(resolved.steps.filter(i=>i.spec.optional).map(i=>i.step),[2,4,5,8])
  assert.deepEqual(resolved.steps[0].parts.map(i=>i.id),['part1','part2'])
  assert.equal(resolved.steps[0].info.duration,10)
  assert.deepEqual(resolved.opening.map(i=>i.id),['intro'])
  assert.deepEqual(resolved.tools.map(i=>i.id),['map','case'])
  assert.deepEqual(resolved.archive.map(i=>i.id),['earlier','copy'])
  assert.equal(resolved.other.length,0)
  assert(!resolved.sequence.some(i=>i.id==='unpublished'))
  assert.deepEqual(outline([{items:[{id:'standalone'}]}],ar=>ar).sequence.map(i=>i.id),['standalone','practice','resources'])
})

test('A short practice set ends the lesson without adding a second exercise', () => {
  const ar=(a,e)=>a, en=(a,e)=>e
  const steps=[{items:['clip'],ar:'Clip'}, {items:[],set:'hqp',count:5,ar:'Practice'}]
  const items=[{id:'clip'},{id:'map',info:{plan:{steps,tools:['map']}}}]
  const result=outline([{items}],ar)
  assert.deepEqual(result.steps.map(i=>i.id),['clip','practice'])
  assert.equal(result.sequence.some(i=>i.id==='dialogue'),false)
  assert.equal(practiceCount(result.practice.spec.count,'hqp',ar),'٥ أسئلة')
  assert.equal(practiceCount(result.practice.spec.count,'hqp',en),'5 questions')
  assert.equal(outline([{items:[{id:'clip'}]}],ar).practice.title,'أسئلة تدريبية')
})

test('Course orientation, domain overview and lesson activities have distinct bilingual levels',()=>{
  const named=(code,en)=>({code,ar:'عنوان '+code,en})
  const plan={
    path:[named('2','Topic'),named('B','Subject'),named('2.B.3','Lesson name')],
    open:['welcome','overview'],code:'2.B.3',
    labels:{welcome:named('start','Welcome'),overview:named('intro','Overview')},
    steps:[{...named('step','Activity name'),items:['one','two'],textEn:'Look for <examples>.'}]
  }
  const items=['welcome','overview','one','two','guide'].map(id=>({id,info:id==='guide'?{plan}:{}}))
  const escape=value=>String(value).replaceAll('<','&lt;').replaceAll('>','&gt;')
  for(const lang of ['ar','en']){
    const t=(ar,en)=>lang==='ar'?ar:en
    const tree=outline([{items}],t)
    const view=hierarchy(tree.plan,{t,escape},escape)
    const contents=view.contents(tree,view.title)
    assert.match(contents,/Welcome[^]*<h3>[^]*Topic[^]*Overview[^]*<h4>[^]*2\.B<[^]*Subject[^]*<h5>[^]*2\.B\.3<[^]*Lesson name[^]*Activity name/)
    assert.equal(contents.match(/Activity name/g).length,1)
    assert.equal(view.label(tree.steps[0]),plan.steps[0][lang])
    const lesson=view.heading(tree.steps[0],'1/1','')
    assert.match(lesson,/<h1 [^]*Lesson name[^]*<\/h1>[^]*<h2>[^]*Activity name[^]*<\/h2>/)
    assert.ok(lesson.includes('class="path-name" lang="'+lang+'"'))
    assert.ok(!lesson.includes('<examples>'))
    if(lang==='en')assert.ok(lesson.includes('&lt;examples&gt;'))
    const partial=outline([{items:items.slice(1)}],t)
    const remaining=view.contents(partial,view.title)
    assert.doesNotMatch(remaining,/Welcome/)
    assert.match(remaining,/Topic[^]*Overview/)
    assert.doesNotMatch(view.heading(partial.opening[0],'',''),/Lesson name/)
  }
})

test('Lesson practice keeps legacy progress IDs and uses a separate question route', () => {
  const en=(_,s)=>s
  const set='practice-4-10'
  const steps=[{items:[],set:'hqp',count:5},{items:['example'],lessonCode:'4.B.5'},
    {items:[],set,count:5,lessonCode:'4.B.5'},{items:[],set},{items:[],set:'other'}]
  const {sequence,practice}=outline([{items:[{id:'map',info:{plan:{steps}}},{id:'example',kind:'video'}]}],en)
  assert.equal(practice.id,'practice')
  assert.deepEqual(sequence.slice(0,3).map(i=>i.id),['practice','example',set])
  assert.equal(sequence.filter(i=>i.kind==='practice').length,2)
  assert.equal(sequence[2].spec.lessonCode,'4.B.5')
  assert.equal(practiceCount(5,set,en),'5 questions')
})

test('Only the owner can fetch lesson questions and review an active item after a valid choice', async () => {
  const {io,call}=fixture()
  const set='practice-4-10'
  const id='CPHQ-L4.10-P01'
  const item={id,stem:'Example',task:['Which?'],choices:[['One'],['Two'],['Three'],['Four']]}
  const answer={correct_index:2,rationales:[['A'],['B'],['C'],['D']]}
  let reads=0
  io.materials=async()=>{
    reads++
    return {questions:{[set]:[{...item,...answer}],hqp:[{id:'old'}]},answers:{[id]:answer}}
  }
  await call('practice',{set},403,'student')
  await call('explain',{id,choice:0},403,'student')
  assert.equal(reads,0)
  assert.deepEqual(await call('practice',{set}),{questions:[item]})
  assert.deepEqual(await call('practice',{set:'hqp'}),{questions:[{id:'old'}]})
  await call('practice',{set:'practice-4-9'},404)
  await call('explain',{id},400)
  await call('explain',{id,choice:4},400)
  await call('explain',{id:'CPHQ-L4.10-P02',choice:1},404)
  assert.deepEqual(await call('explain',{id,choice:0}),answer)
})
