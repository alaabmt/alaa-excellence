// Attachments use their own private bucket. They never become course activities.
export const formats = new Map([
  ['application/pdf','pdf'], ['text/csv','csv'],
  ['application/vnd.openxmlformats-officedocument.wordprocessingml.document','docx'],
  ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','xlsx']
])
export const maxSupportBytes=20*1024*1024
export const supportKey=({code,id,mime})=>'course/'+code+'/'+id+'.'+formats.get(mime)

// Only sessions with a released activity can host an attachment. The legacy
// steps without an explicit code belong to the plan's first lesson.
export function availableSessions(modules){
  const items=modules.flatMap(m=>m.items)
  const ids=new Set(items.map(i=>i.id))
  const sessions=new Map()
  for(const item of items){
    const p=item.info?.plan,first=p?.path?.[2]
    if(!first?.code||!Array.isArray(p.steps))continue
    const available=new Set(p.steps.filter(s=>s.items?.some(id=>ids.has(id)) ||
      /^(?:hqp|a1|practice-[1-7]-[1-9]\d?)$/.test(s.set||'')).map(s=>s.lessonCode||first.code))
    for(const entry of [first,...(p.upcomingLessons||[])]){
      const {code,ar,en}=entry
      if(available.has(code)&&/^[1-7](?:\.[A-Z])?\.[1-9]\d?(?:\.[a-z])?$/.test(code)&&ar&&en)
        sessions.set(code,{code,ar,en})
    }
  }
  return [...sessions.values()]
}

export function publishedFiles(files,sessions){
  const valid=new Set(sessions.map(x=>x.code))
  return (files||[]).filter(f=>f.published===true&&valid.has(f.code))
    .map(({id,code,title,en,mime,size})=>({id,code,title,en,mime,size,published:true}))
}

// Verify the internal Office package structure without decompressing documents.
// Reject encrypted, multi-disk, ZIP64, path-traversing and macro packages.
function office(bytes,ext){
  const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)
  const u16=i=>view.getUint16(i,true),u32=i=>view.getUint32(i,true)
  if(bytes.length<22 || u32(0)!==0x04034b50)return false
  let end=bytes.length-22
  while(end>=Math.max(0,bytes.length-65557) && u32(end)!==0x06054b50)end--
  if(end<Math.max(0,bytes.length-65557) || end+22+u16(end+20)!==bytes.length || u32(end+4)!==0)return false
  const count=u16(end+10),names=new Set(),decoder=new TextDecoder()
  let pos=u32(end+16)
  if(!count||count!==u16(end+8)||count===65535||pos+u32(end+12)!==end)return false
  for(let i=0;i<count;i++){
    if(pos+46>end||u32(pos)!==0x02014b50||(u16(pos+8)&1)||![0,8].includes(u16(pos+10)))return false
    const length=u16(pos+28),local=u32(pos+42)
    if(!length||pos+46+length>end||local+30+length>pos||u32(local)!==0x04034b50)return false
    const name=decoder.decode(bytes.subarray(pos+46,pos+46+length))
    if(names.has(name)||/\\|^\/|(^|\/)\.\.(\/|$)|vbaProject|activeX|\.exe$|\x00/i.test(name))return false
    if(u16(local+26)!==length||decoder.decode(bytes.subarray(local+30,local+30+length))!==name)return false
    names.add(name)
    pos+=46+length+u16(pos+30)+u16(pos+32)
  }
  return pos===end&&names.has('[Content_Types].xml')&&names.has('_rels/.rels')&&
    names.has(ext==='docx'?'word/document.xml':'xl/workbook.xml')
}
export function validSupport(bytes,mime){
  const kind=formats.get(mime)
  if(!kind||!bytes?.length||bytes.length>maxSupportBytes)return false
  if(kind==='pdf'){
    const text=new TextDecoder()
    return text.decode(bytes.subarray(0,5))==='%PDF-' && text.decode(bytes.slice(-1024)).includes('%%EOF')
  }
  if(kind==='csv'){
    if(bytes.includes(0))return false
    try{
      const text=new TextDecoder('utf-8',{fatal:true}).decode(bytes).trim()
      return text.length>0&&!/^<(?:!doctype|html|script|svg|\?xml)/i.test(text)&&!text.startsWith('%PDF-')
    }catch{return false}
  }
  return office(bytes,kind)
}
