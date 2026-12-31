import { createClient } from 'npm:@supabase/supabase-js@2.57.4'
import { validSupport } from './support.mjs'
import { createHandler } from './handler.mjs'

const url = Deno.env.get('SUPABASE_URL')!
const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const anon = Deno.env.get('SUPABASE_ANON_KEY')!
const bucket = 'cphq-lms-private'
const db = createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}})
const files = db.storage.from(bucket)
const supportBucket = 'cphq-lesson-resources'
const support = db.storage.from(supportBucket)
const table = () => db.from('cphq_lms_state')

// Course media use signature ranges. Small support files are verified in full.
async function range(path:string, start:number, end:number, size:number, mime:string, source=bucket) {
  const r = await fetch(url+'/storage/v1/object/authenticated/'+source+'/'+path,{
    headers:{apikey:key, Authorization:'Bearer '+key, Range:'bytes='+start+'-'+end, 'Accept-Encoding':'identity'},
    redirect:'error'
  })
  const matches = (r.status===206 && r.headers.get('content-range')==='bytes '+start+'-'+end+'/'+size)
    || (r.status===200 && start===0 && end===size-1 && Number(r.headers.get('content-length'))===size)
  if(!matches || r.headers.get('content-type')?.split(';')[0].trim()!==mime){
    await r.body?.cancel()
    return null
  }
  const bytes = new Uint8Array(await r.arrayBuffer())
  return bytes.length===end-start+1 ? bytes : null
}

Deno.serve(createHandler({
  async ownerId(user:{email?:string,email_confirmed_at?:string}){
    const {data,error}=await table().select('owner_id,owner_email').eq('course','cphq').single()
    if(error)throw error
    if(!user.email_confirmed_at || !data.owner_email || user.email?.trim().toLowerCase()!==data.owner_email)return null
    return data.owner_id
  },
  async user(token:string) {
    // Verify identity with Auth for each operation. Do not bind this session to the service client.
    const r=await fetch(url+'/auth/v1/user',{headers:{apikey:anon,Authorization:'Bearer '+token}})
    if(!r.ok){await r.body?.cancel();return null}
    return r.json()
  },
  async catalog(){
    const {data,error}=await table().select('released,guides:supplements->guides').eq('course','cphq').single()
    if(error)throw error
    return data.released.map((section:any)=>({
      ...section,items:section.items.map((item:any)=>{
        const info=data.guides?.[item.revisionId]
        return info ? {...item,info} : item
      })
    }))
  },
  async lesson(id:string){
    // A validated revision, never a caller-supplied PostgREST path.
    if(!/^[a-f0-9-]{36}$/i.test(id))return null
    const {data,error}=await table().select('pages:supplements->pages').eq('course','cphq').single()
    if(error)throw error
    return data.pages?.[id]??null
  },
  async materials(){
    const {data,error}=await table().select('files:supplements->files,questions:supplements->questions,answers:supplements->answers').eq('course','cphq').single()
    if(error)throw error
    return data
  },
  async state(){
    const {data,error}=await table().select('version,outline,assets,released').eq('course','cphq').single()
    if(error)throw error
    return data
  },
  async save(row:{version:number,outline:unknown,assets:unknown,released:unknown}){
    const {data,error}=await table().update({...row,version:row.version+1,updated_at:new Date().toISOString()})
      .eq('course','cphq').eq('version',row.version).select('version,outline,assets').maybeSingle()
    if(error)throw error
    return data
  },
  async supportList(){
    const {data,error}=await table().select('files:assets->sessionFiles').eq('course','cphq').single()
    if(error)throw error
    return data.files||[]
  },
  async supportTicket(path:string){
    const {data,error}=await support.createSignedUploadUrl(path,{upsert:false})
    if(error)throw error
    return {uploadURL:data.signedUrl,token:data.token}
  },
  async inspectSupport(path:string,size:number,mime:string){
    const bytes=await range(path,0,size-1,size,mime,supportBucket)
    return Boolean(bytes && validSupport(bytes,mime))
  },
  async supportURL(path:string){
    const {data,error}=await support.createSignedUrl(path,120,{download:true})
    if(error)throw error
    return data.signedUrl
  },
  async removeSupport(path:string){
    const {error}=await support.remove([path])
    if(error)throw error
  },
  async ticket(path:string){
    const {data,error}=await files.createSignedUploadUrl(path,{upsert:false})
    if(error)throw error
    return {uploadURL:data.signedUrl,token:data.token}
  },
  async inspect(path:string,size:number,mime:string){
    const head=await range(path,0,Math.min(size,1024)-1,size,mime)
    if(!head)return null
    const tail=mime==='application/pdf' && size>1024 ? await range(path,size-1024,size-1,size,mime) : head
    return tail ? {head,tail} : null
  },
  async readURL(path:string){
    const {data,error}=await files.createSignedUrl(path,120)
    if(error)throw error
    return data.signedUrl
  },
  async remove(path:string){
    const {error}=await files.remove([path])
    if(error)throw error
  }
}))

