// The course and all media are separately authorized by the course server.
import {createAuthClient} from '/assets/js/assessment-auth-client.js'
const slot=document.querySelector('template[data-private-course]')
let revision=0, entry
function remove(){
  revision++
  entry?.remove()
  entry=undefined
}
async function render(client, id){
  remove()
  if(!id)return
  const token=revision
  try{
    const {data,error}=await client.functions.invoke('cphq-lms',{body:{action:'catalog'}})
    if(token!==revision||error||data?.owner!==true)return
    const latest=await client.auth.getSession()
    if(token!==revision||latest.error||latest.data?.session?.user?.id!==id)return
    entry=slot.content.firstElementChild.cloneNode(true)
    slot.after(entry)
  } catch { /* Keep the entry absent when verification fails. */ }
}
if(slot){
  try {
    const client=await createAuthClient()
    client.auth.onAuthStateChange((event,session)=>{
      remove()
      const token=revision
      if(event!=='SIGNED_OUT' && session?.user?.id){
        setTimeout(()=>{if(token===revision)void render(client,session.user.id)},0)
      }
    })
    window.addEventListener('pagehide',remove)
    window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
  } catch { /* Public practice stays available. */ }
}
