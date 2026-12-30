// Run with node --test tests/cphq-session-resources.test.mjs. In-memory fixtures only.
import test from 'node:test'
import assert from 'node:assert/strict'
import { createHandler } from '../supabase/functions/cphq-lms/handler.mjs'
import { validSupport } from '../supabase/functions/cphq-lms/support.mjs'

const owner = {
  id: '11111111-1111-4111-8111-111111111111', email: 'owner@example.invalid',
  role: 'authenticated', email_confirmed_at: '2026-01-01T00:00:00Z'
}
const first = {code:'1.A.1', ar:'الدرس الأول', en:'First lesson'}
const second = {code:'1.A.2', ar:'الدرس الثاني', en:'Second lesson'}
const pdf = {code:second.code, title:'دليل', en:'Guide', size:3200, mime:'application/pdf'}
const sheets = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
const docs = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
const cap = 20 * 1024 * 1024

test('PDF checks require both the signature and the file trailer',()=>{
  const bytes = Buffer.from('%PDF-1.7\n1 0 obj\n<< /Type /Catalog >>\nendobj\n%%EOF\n')
  assert.ok(validSupport(bytes,pdf.mime))
  for (const bad of [bytes.subarray(5), bytes.subarray(0,-6), Buffer.alloc(0)]) {
    assert.equal(validSupport(bad,pdf.mime),false)
  }
  assert.equal(validSupport(bytes,sheets),false)
  assert.equal(validSupport(bytes,'text/csv'),false)
})

test('CSV checks accept bilingual UTF-8 and reject binary, HTML and malformed text',()=>{
  const csv = Buffer.from('\ufeffCode,Title\r\n1.A.1,الأدوات\r\n')
  assert.ok(validSupport(csv,'text/csv'))
  for (const bad of [Buffer.from('  \r\n'), Buffer.from('a,b\0'), Buffer.from([0xc3,0x28]),
    Buffer.from('  <!DOCTYPE html><html></html>')]) {
    assert.equal(validSupport(bad,'text/csv'),false)
  }
})

// Minimal ZIP directory fixture. Only file names and package structure are
// inspected here. No actual author documents or decompression are required.
function packageBytes(names) {
  const records = [], directory = []
  let offset = 0
  for (const name of names) {
    const text = Buffer.from(name)
    const local = Buffer.alloc(30), central = Buffer.alloc(46)
    local.writeUInt32LE(0x04034b50,0)
    local.writeUInt16LE(text.length,26)
    central.writeUInt32LE(0x02014b50,0)
    central.writeUInt16LE(text.length,28)
    central.writeUInt32LE(offset,42)
    records.push(local,text)
    directory.push(central,text)
    offset += local.length + text.length
  }
  const end = Buffer.alloc(22), index = Buffer.concat(directory)
  end.writeUInt32LE(0x06054b50,0)
  end.writeUInt16LE(names.length,8)
  end.writeUInt16LE(names.length,10)
  end.writeUInt32LE(index.length,12)
  end.writeUInt32LE(offset,16)
  return Buffer.concat([...records,index,end])
}

test('Office checks distinguish document and workbook packages from mislabeled files',()=>{
  const common = ['[Content_Types].xml','_rels/.rels']
  const word = packageBytes([...common,'word/document.xml'])
  const workbook = packageBytes([...common,'xl/workbook.xml'])
  assert.ok(validSupport(word,docs))
  assert.ok(validSupport(workbook,sheets))
  assert.equal(validSupport(word,sheets),false)
  assert.equal(validSupport(workbook,docs),false)
  assert.equal(validSupport(workbook.subarray(0,-1),sheets),false)
  assert.equal(validSupport(packageBytes(['notes.txt']),docs),false)
  assert.equal(validSupport(Buffer.from('Filename.xlsx'),sheets),false)
})

function fixture() {
  const plan = {
    code:first.code, path:[{code:'1'}, {code:'A'}, first], upcomingLessons:[second],
    steps:[{items:['vid']}, {lessonCode:second.code, items:['vid2']}]
  }
  const db = {
    version:1, assets:{}, outline:{v:1, modules:[]},
    released:[{items:[
      {id:'map', kind:'reading', revisionId:'33333333-3333-4333-8333-333333333333', info:{format:'map', plan}},
      {id:'vid', kind:'video'}, {id:'vid2', kind:'video'}
    ]}]
  }
  const files = new Map(), signed = [], writes = []
  const io = {
    user: token => ({
      owner, other:{...owner,id:'22222222-2222-4222-8222-222222222222'},
      pending:{...owner,email_confirmed_at:null}
    })[token],
    ownerId: () => owner.id,
    catalog: () => structuredClone(db.released),
    state: () => structuredClone(db),
    save(row) {
      if (row.version !== db.version) return null
      writes.push('save')
      Object.assign(db,structuredClone(row),{version:row.version+1})
      return structuredClone(db)
    },
    async supportTicket(path) {
      signed.push(path)
      return {uploadURL:'https://upload.invalid/'+path,token:'fixture'}
    },
    async inspectSupport(path,size,mime) {
      return files.has(path) && files.get(path).mime===mime && files.get(path).size===size
    },
    async supportURL(path) {
      signed.push(path)
      return 'https://download.invalid/'+path
    },
    async removeSupport(path) { writes.push('remove'); files.delete(path) }
  }
  const handler = createHandler(io)
  async function call(action,params={},expected=200,user='owner') {
    const response = await handler(new Request('https://edge.invalid/',{
      method:'POST', headers:{origin:'https://tamayuz10x.com',authorization:'Bearer '+user},
      body:JSON.stringify({action,version:db.version,...params})
    }))
    const data = await response.json()
    assert.equal(response.headers.get('cache-control'),'private, no-store')
    if (expected==='reject') assert.ok(response.status>=400 && response.status<500,action+' '+response.status)
    else assert.equal(response.status,expected,action+' '+JSON.stringify(data))
    return data
  }
  async function upload(meta=pdf) {
    const {path,id} = await call('prepareSupport',meta)
    assert.ok(id && path)
    assert.equal(signed.at(-1),path)
    files.set(path,meta)
    const editor = await call('completeSupport',{...meta,id})
    const record = editor.sessionFiles.find(file=>file.id===id)
    assert.ok(record)
    for (const [key,value] of Object.entries({...meta,published:false})) assert.equal(record[key],value)
    return {path,ref:{id,code:meta.code}}
  }
  return {db,io,files,signed,writes,call,upload}
}

test('Only the verified course owner can manage files or request a download',async()=>{
  const {call,signed,writes} = fixture()
  for (const action of ['prepareSupport','completeSupport','publishSupport','unpublishSupport','discardSupport','downloadSupport']) {
    for (const [user,status] of [['expired',401],['pending',403],['other',403]]) {
      await call(action,{...pdf,draft:false},status,user)
    }
  }
  assert.deepEqual(signed,[])
  assert.deepEqual(writes,[])
})

test('A resource stays private until release and cannot be fetched from a different session',async()=>{
  const {db,call,upload,files,signed,writes} = fixture()
  const original = structuredClone(db.released)
  const {sessions} = await call('editor')
  assert.deepEqual(sessions.map(s=>s.code),[first.code,second.code])
  const {path,ref} = await upload()
  const sibling = await upload({...pdf,code:first.code,title:'أداة',mime:sheets})
  assert.deepEqual((await call('catalog')).sessionFiles??[],[])
  assert.equal((await call('downloadSupport',{...ref,draft:true})).url,'https://download.invalid/'+path)
  const wrong = {...ref,code:first.code}
  const count = signed.length
  await call('downloadSupport',{...ref,draft:false},'reject')
  await call('downloadSupport',{...wrong,draft:true},'reject')
  await call('publishSupport',wrong,'reject')
  await call('discardSupport',wrong,'reject')
  await call('publishSupport',{...ref,version:db.version-1},409)
  assert.equal(signed.length,count)
  const published = await call('publishSupport',ref)
  assert.equal(published.sessionFiles.find(f=>f.id===ref.id).published,true)
  const catalog = await call('catalog')
  assert.deepEqual(catalog.sessionFiles.map(f=>[f.code,f.id]),[[second.code,ref.id]])
  assert.ok(!JSON.stringify(catalog).includes(sibling.ref.id))
  assert.ok(!JSON.stringify(catalog).includes(path))
  await call('discardSupport',ref,'reject')
  await call('downloadSupport',{...wrong,draft:false},'reject')
  assert.equal(signed.length,count)
  assert.equal((await call('downloadSupport',{...ref,draft:false})).url,'https://download.invalid/'+path)
  await call('unpublishSupport',ref)
  assert.deepEqual((await call('catalog')).sessionFiles??[],[])
  await call('downloadSupport',{...ref,draft:false},'reject')
  assert.ok(files.has(path))
  await call('discardSupport',ref)
  assert.deepEqual(writes.slice(-2),['save','remove'])
  assert.ok(!files.has(path) && files.has(sibling.path))
  assert.deepEqual((await call('editor')).sessionFiles.map(f=>f.id),[sibling.ref.id])
  assert.deepEqual(db.released,original)
})

test('Resources in one session can be published and withdrawn independently',async()=>{
  const {call,upload} = fixture()
  const a = await upload()
  const b = await upload({...pdf,mime:docs})
  assert.notEqual(a.path,b.path)
  await call('publishSupport',a.ref)
  await call('publishSupport',b.ref)
  assert.equal((await call('catalog')).sessionFiles.length,2)
  await call('unpublishSupport',a.ref)
  assert.deepEqual((await call('catalog')).sessionFiles.map(f=>f.id),[b.ref.id])
})

test('Withdrawing the last released activity also hides its supporting files',async()=>{
  const {db,call,upload,signed} = fixture()
  const {ref} = await upload()
  await call('publishSupport',ref)
  db.released[0].items = db.released[0].items.filter(i=>i.id!=='vid2')
  const count = signed.length
  assert.deepEqual((await call('catalog')).sessionFiles??[],[])
  await call('downloadSupport',{...ref,draft:false},'reject')
  assert.equal(signed.length,count)
})

test('A failing save cannot remove a stored resource',async()=>{
  const {files,io,writes,call,upload} = fixture()
  const {ref,path} = await upload()
  io.save = async()=>null
  await call('discardSupport',ref,409)
  assert.ok(files.has(path))
  assert.ok(!writes.includes('remove'))
  assert.equal((await call('editor')).sessionFiles[0].id,ref.id)
})

test('The service checks lesson, metadata and uploaded bytes before attaching a resource',async()=>{
  const {call,files,signed,writes} = fixture()
  for (const invalid of [{code:'1.A.99'},{title:' '},{title:'a'.repeat(121)},{en:'a'.repeat(121)},
    {size:0},{size:cap+1},{mime:'text/html'},{mime:'video/mp4'}]) {
    await call('prepareSupport',{...pdf,...invalid},'reject')
  }
  assert.deepEqual(signed,[])
  for (const mime of [docs,sheets,'text/csv']) await call('prepareSupport',{...pdf,mime,size:cap})
  const {path,id} = await call('prepareSupport',pdf)
  await call('completeSupport',{...pdf,id},'reject')
  files.set(path,pdf)
  await call('completeSupport',{...pdf,id,size:pdf.size+1},'reject')
  await call('completeSupport',{...pdf,id,code:first.code},'reject')
  assert.deepEqual(writes,[])
  await call('completeSupport',{...pdf,id})
  await call('completeSupport',{...pdf,id},'reject')
  assert.equal((await call('editor')).sessionFiles.length,1)
})
