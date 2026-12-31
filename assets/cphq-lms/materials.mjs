import {checkedURL} from './transfer.mjs'
import {mountVideo} from './watch.mjs?v=player4'

export function mountMaterials(host,api){
  const {t,request}=api
  const wrapper=document.createElement('div')
  wrapper.className='resources-list'
  wrapper.textContent=t('جارٍ فتح المرفقات…','Loading resources…')
  host.append(wrapper)
  let gone=false, ticket=0, clear=null, activeEntry=null
  const stop=()=>{ticket++;clear?.();clear=null;activeEntry=null}
  function render(record){
    const entry=document.createElement('details')
    const title=document.createElement('summary')
    const text=t(record.title,record.en||record.title)
    title.textContent=text
    const content=document.createElement('div')
    entry.append(title,content)
    wrapper.append(entry)
    entry.ontoggle=async()=>{
      if(gone)return
      if(!entry.open){if(activeEntry===entry)stop();content.replaceChildren();return}
      if(!wrapper.isConnected)return
      stop()
      activeEntry=entry
      for(const other of wrapper.querySelectorAll('details[open]'))if(other!==entry)other.open=false
      const current=ticket
      const active=()=>!gone&&current===ticket&&entry.open
      const load=()=>request('attachment',{id:record.id})
      content.replaceChildren()
      if(record.mime.startsWith('video/')){
        clear=mountVideo(content,{...record,title:text,revisionId:record.id},api,load)
        return
      }
      content.textContent=t('جارٍ الفتح…','Opening…')
      try{
        const file=await load()
        if(!active())return
        const url=checkedURL(file.url,'get')
        const kind=file.mime.split('/')[0]
        if(kind==='image'||kind==='audio'){
          const media=document.createElement(kind==='image'?'img':'audio')
          if(kind==='image')media.alt=text
          else{media.controls=true;media.preload='metadata'}
          if(kind==='audio')clear=()=>{media.pause();media.removeAttribute('src');media.load()}
          media.src=url
          content.replaceChildren(media)
        }else{
          const response=await fetch(url,{credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',redirect:'error'})
          if(!response.ok)throw Error(t('أعد فتح المرفق للمحاولة مجددًا.','Reopen this resource to try again.'))
          const pre=document.createElement('pre')
          pre.dir='auto';pre.textContent=await response.text()
          if(active())content.replaceChildren(pre)
        }
      }catch(e){if(active())content.textContent=e.message}
    }
  }
  void request('extras').then(({files})=>{
    if(gone)return
    wrapper.replaceChildren()
    for(const file of files)render(file)
    if(!files.length)wrapper.textContent=t('لا توجد مرفقات.','No resources yet.')
  }).catch(err=>{if(!gone)wrapper.textContent=err.message})
  return ()=>{gone=true;stop();wrapper.remove()}
}
