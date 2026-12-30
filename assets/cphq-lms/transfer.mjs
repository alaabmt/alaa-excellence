// Upload only to the single, immutable object authorized by the course server.
const CHUNK=6*1024*1024
const origin=new URL(window.TAMAYUZ_AUTH_CONFIG.publicConfigEndpoint).origin
const base=origin.replace('.supabase.co','.storage.supabase.co')
export function checkedURL(raw,mode,support=false){
  const u=new URL(raw)
  const prefix='/storage/v1/object/'+(mode==='put'?'upload/sign':'sign')+(support?'/cphq-lesson-resources/course/':'/cphq-lms-private/course/')
  if(u.origin!==origin || !u.pathname.startsWith(prefix) || !u.searchParams.has('token')) throw new Error('Invalid storage destination')
  return u.href
}

function standard(ticket,file,signal,onProgress,support) {
  const dest=checkedURL(ticket.uploadURL,'put',support)
  return new Promise((resolve,reject)=>{
    const xhr=new XMLHttpRequest()
    const cancel=()=>xhr.abort()
    const fail=()=>reject(new Error('upload'))
    xhr.open('PUT',dest)
    xhr.timeout=15*60*1000
    xhr.setRequestHeader('x-upsert','false')
    xhr.upload.onprogress=e=>{if(e.lengthComputable)onProgress(99*e.loaded/e.total)}
    xhr.onload=()=>xhr.status>=200 && xhr.status<300?resolve():fail()
    xhr.onabort=xhr.onerror=xhr.ontimeout=fail
    xhr.onloadend=()=>signal.removeEventListener('abort',cancel)
    const body=new FormData()
    body.append('cacheControl','0')
    body.append('',file,'resource')
    signal.throwIfAborted()
    signal.addEventListener('abort',cancel,{once:true})
    xhr.send(body)
  })
}

export async function transfer(ticket,file,signal,onProgress,support=false){
  signal.throwIfAborted()
  if(file.size<=CHUNK)return standard(ticket,file,signal,onProgress,support)
  // Use resumable uploads for large assets. No service credentials or user session in the upload.
  const headers={'Tus-Resumable':'1.0.0','x-signature':ticket.token}
  const fields={bucketName:support?'cphq-lesson-resources':'cphq-lms-private',objectName:ticket.path,contentType:file.type,cacheControl:'0'}
  const metadata=Object.entries(fields).map(([k,v])=>k+' '+btoa(v)).join(',')
  const endpoint=base+'/storage/v1/upload/resumable/sign'
  let location
  try{
    const r=await fetch(endpoint,{method:'POST',headers:{...headers,'Upload-Length':String(file.size),'Upload-Metadata':metadata},signal,redirect:'error'})
    if(!r.ok||!r.headers.get('location'))throw new Error('init')
    location=new URL(r.headers.get('location'),endpoint)
    if(![origin,base].includes(location.origin)||!location.pathname.startsWith('/storage/v1/upload/resumable/'))throw new Error('origin')
  }catch{
    signal.throwIfAborted()
    return standard(ticket,file,signal,onProgress,support)
  }
  let offset=0,retries=0
  while(offset<file.size){
    signal.throwIfAborted()
    const end=Math.min(offset+CHUNK,file.size)
    try {
      const r=await fetch(location,{method:'PATCH',headers:{...headers,'Upload-Offset':String(offset),'Content-Type':'application/offset+octet-stream'},
        body:file.slice(offset,end),signal,redirect:'error'})
      if(!r.ok||Number(r.headers.get('upload-offset'))!==end)throw new Error('chunk')
      offset=end
      retries=0
    }catch{
      signal.throwIfAborted()
      if(++retries>3)throw new Error('retry')
      await new Promise(r=>setTimeout(r,700*retries))
      const r=await fetch(location,{method:'HEAD',headers,signal,redirect:'error',cache:'no-store'}).catch(()=>null)
      const current=r?.headers.get('upload-offset')
      if(r?.ok && current!=null && [offset,end].includes(Number(current)))offset=Number(current)
      else if(!offset && r && !r.ok)return standard(ticket,file,signal,onProgress,support)
    }
    onProgress(offset/file.size*99)
  }
}
