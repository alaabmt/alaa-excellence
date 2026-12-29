import {checkedURL} from './transfer.mjs'

// Only obtain a short-lived URL when the owner opens an individual attachment.
export function mountMaterials(parent, {t, request, escape, notify}) {
  const section=document.createElement('details')
  section.id='course-files'
  section.className='panel course-files'
  section.innerHTML='<summary>'+t('الملفات المرفقة والتسجيلات الصوتية','Attachments and audio recordings')+'</summary><div class="file-list" aria-live="polite"></div>'
  parent.append(section)
  const list=section.querySelector('.file-list')
  let loaded=false, disposed=false, serial=0, files=[]
  const dialog=document.createElement('dialog')
  dialog.className='file-view'
  dialog.setAttribute('aria-labelledby','extra-title')
  parent.append(dialog)
  function clear(){
    const media=dialog.querySelector('audio,video')
    if(media){media.pause();media.removeAttribute('src');media.load()}
    dialog.replaceChildren()
  }
  dialog.onclose=clear
  section.ontoggle=async()=>{
    if(!section.open||loaded||disposed)return
    loaded=true
    list.textContent=t('جارٍ تحميل الملفات…','Loading files…')
    try{
      const result=await request('extras')
      if(disposed)return
      files=result.files
      list.innerHTML=files.map((file,n)=>{
        const title=t(file.title,file.en || file.title)
        return '<button class="extra-row" type="button" data-file="'+n+'" aria-haspopup="dialog"><bdi>'+escape(title)+'</bdi><small dir="ltr">'+
          escape(file.mime.split('/').pop().toUpperCase())+' · '+(file.size>1048576?(file.size/1048576).toFixed(1)+' MB':Math.ceil(file.size/1024)+' KB')+'</small></button>'
      }).join('')||t('لا توجد مرفقات حاليًا.','No attachments yet.')
    }catch(err){
      if(!disposed){loaded=false;list.textContent=err.message}
    }
  }
  list.onclick=async e=>{
    const button=e.target.closest('[data-file]')
    if(!button||disposed)return
    const record=files[Number(button.dataset.file)], ticket=++serial
    button.disabled=true
    try{
      const file=await request('attachment',{id:record.id})
      if(disposed||ticket!==serial)return
      const url=checkedURL(file.url,'get')
      clear()
      dialog.innerHTML='<div class="dialog-head"><h2 id="extra-title" dir="auto"></h2><button type="button" class="secondary">'+t('إغلاق','Close')+'</button></div>'
      dialog.querySelector('h2').textContent=t(record.title,record.en || record.title)
      dialog.querySelector('button').onclick=()=>dialog.close()
      const kind=file.mime.split('/')[0]
      if(['audio','video','image'].includes(kind)){
        const media=document.createElement(kind==='image'?'img':kind)
        if(kind==='image')media.alt=dialog.querySelector('h2').textContent
        else{media.controls=true;media.playsInline=true;media.preload='metadata'}
        media.src=url
        dialog.append(media)
      } else {
        const pre=document.createElement('pre')
        pre.dir='auto'
        pre.textContent=t('جارٍ الفتح…','Opening…')
        dialog.append(pre)
        fetch(url,{credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'})
          .then(r=>{if(!r.ok)throw Error();return r.text()})
          .then(text=>{pre.textContent=text})
          .catch(()=>{pre.textContent=t('افتح الملف من الرابط أدناه.','Open the file using the link below.')})
      }
      const link=document.createElement('a')
      link.href=url
      link.className='link'
      link.rel='noopener noreferrer'
      link.target='_blank'
      link.textContent=t('فتح الملف في نافذة جديدة','Open file in a new window')
      dialog.append(link)
      dialog.showModal()
    }catch(err){if(!disposed)notify(err.message)}
    finally{button.disabled=false}
  }
  return ()=>{disposed=true;serial++;if(dialog.open)dialog.close();clear();dialog.remove();section.remove()}
}
