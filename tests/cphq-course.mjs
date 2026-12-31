// Local browser test, real authorization handler, synthetic Auth and Storage. No live calls.
import assert from 'node:assert/strict'
import {createHandler} from '../supabase/functions/cphq-lms/handler.mjs'
import {initial} from '../assets/cphq-lms/model.mjs'

export async function checkCourse({page,base,name,practiceState}){
 const account='11111111-1111-4111-8111-111111111111'
 const learner='22222222-2222-4222-8222-222222222222'
 const db={outline:initial(),version:1,assets:{},released:[]}
 const saved=practiceState()
 let puts=0
 const service='https://dqrsjhcfmpjhcxvtxosy.supabase.co'
 const mock=createHandler({
   ownerId:async()=>account,
   user:async token=>({role:'authenticated',email:'fixture@example.org',email_confirmed_at:'2026-01-01T00:00:00Z',id:token==='qa-owner'?account:learner}),
   state:async()=>structuredClone(db),
   catalog:async()=>structuredClone(db.released),
   lesson:async()=>null,
   save:async row=>{assert.equal(row.version,db.version);Object.assign(db,row,{version:row.version+1});return db},
   remove:async()=>{},readURL:async path=>service+'/storage/v1/object/sign/cphq-lms-private/'+path+'?token=fake',
   ticket:async path=>({uploadURL:service+'/storage/v1/object/upload/sign/cphq-lms-private/'+path+'?token=fake'}),
   inspect:async()=>{assert(puts>0);return {head:Buffer.from('%PDF-'),tail:Buffer.from('%%EOF')}}
 })
 const headers={'Access-Control-Allow-Origin':base,'Access-Control-Allow-Headers':'authorization,content-type,x-upsert','Access-Control-Allow-Methods':'POST,PUT,OPTIONS,GET'}
 await page.route(service+'/functions/v1/cphq-lms',async route=>{
   const req=route.request()
   if(req.method()==='OPTIONS')return route.fulfill({status:204,headers})
   const r=await mock(new Request(req.url(),{method:'POST',body:req.postData(),headers:{origin:'https://tamayuz10x.com',authorization:req.headers().authorization}}))
   return route.fulfill({status:r.status,headers,contentType:'application/json',body:await r.text()})
 })
 await page.route(service+'/storage/**',async route=>{
   const req=route.request()
   if(req.method()==='PUT'){assert(req.url().includes('/object/upload/sign/'));puts++}
   return route.fulfill({status:req.method()==='OPTIONS'?204:200,headers})
 })
 const admin=base+'/cphq-course-admin.html?lang=ar'
 const course=base+'/cphq-course.html?lang=en'
 const sign=async token=>page.evaluate(token=>localStorage.setItem('qa-session',JSON.stringify({user:{id:token},access_token:token})),token)
 const overflow=async()=>{
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1 || [...document.querySelectorAll('dialog[open]')].some(d=>d.scrollWidth>d.clientWidth+2)),false,name+' overflow')
 }
 const shot=async path=>{await overflow();await page.screenshot({path:'test-results/cphq/'+name+'-lms-'+path+'.png',fullPage:true})}
 const action=a=>page.locator('[data-action="'+a+'"]')
 page.setDefaultTimeout(6000)
 await page.goto(course)
 await page.locator('main a[href^="/account/login"]').waitFor()
 await overflow()
 await sign('qa-student')
 await page.goto(admin)
 await page.locator('.gate a[href^="/account/"]').waitFor()
 assert.equal(await action('slot').count(),0)
 await sign('qa-owner')
 await page.goto(admin)
 await action('slot').first().waitFor()
 assert.equal(await action('slot').count(),8)
 await shot('editor')
 await action('newItem').click()
 await page.locator('[data-action="insert"][data-id="video"]').click()
 await action('slot').nth(8).waitFor()
 await page.reload()
 await action('slot').nth(8).waitFor()
 // Only synthetic placeholders belong in the public test suite.
 const titles=[
   [0,'QA video <private> & خطة تجريبية — a long working title to exercise narrow mobile layouts'],
   [7,'QA reading (private)'],
   [8,'عنوان تجريبي لاختبار خاص']
 ]
 await action('editModule').click()
 await page.locator('#module-title').fill('QA module with a long name for narrow displays')
 await page.locator('#module-form [type="submit"]').click()
 await page.locator('#admin-current').getByText('QA module',{exact:false}).waitFor()
 for(const [i,title] of titles){
   await action('slot').nth(i).click()
   await page.locator('#plan-title').fill(title)
   if(i===8)assert.equal(await page.locator('#asset-file').count(),0)
   await action('savePlan').click()
   await action('slot').nth(i).locator('.admin-status.planned').waitFor()
 }
 assert.equal(puts,0)
 assert.deepEqual(db.released,[])
 assert.deepEqual(db.assets,{})
 await page.reload()
 await page.locator('.admin-status.planned').first().waitFor()
 for(const [i,title] of titles)assert.equal(await action('slot').nth(i).locator('.admin-item-title').textContent(),title)
 await shot('plan')
 await action('slot').nth(8).click()
 await page.locator('#plan-title').fill('')
 await action('savePlan').click()
 await action('slot').nth(8).locator('.admin-status.empty').waitFor()
 await action('undo').click()
 await action('slot').nth(8).locator('.admin-status.planned').waitFor()
 await page.goto(admin.replace('lang=ar','lang=en'))
 await page.locator('.admin-status.planned').first().waitFor()
 await overflow()
 await page.goto(admin)
 await action('slot').nth(7).click()
 assert.equal(await page.locator('#asset-title').evaluate(el=>el.value),titles[1][1])
 await page.locator('#asset-title').fill('QA <draft>')
 await shot('upload')
 await page.locator('#asset-file').setInputFiles({name:'test.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF-%%EOF')})
 await action('upload').click()
 await page.locator('.admin-status.draft').waitFor()
 assert.equal(puts,1)
 await sign('qa-student')
 await page.goto(course)
 await page.locator('.gate a[href^="/account/"]').waitFor()
 assert.equal(await page.locator('[data-resource]').count(),0)
 assert(!await page.getByText('QA <draft>').count())
 for(const [,title] of titles)assert(!await page.getByText(title).count())
 assert.equal(await page.locator('a[href^="/cphq-course-admin"]').count(),0)
 await shot('denied')
 await sign('qa-owner')
 await page.goto(course)
 await page.locator('.course-empty').waitFor()
 assert(!await page.getByText('QA <draft>').count())
 await shot('empty')
 await page.goto(admin)
 await action('slot').nth(7).click()
 await action('publish').click()
 await action('confirm').click()
 await page.locator('.admin-status.live').waitFor()
 await sign('qa-student')
 await page.goto(course)
 await page.locator('.gate a[href^="/account/"]').waitFor()
 assert.equal(await page.locator('[data-resource]').count(),0)
 assert.equal(await page.locator('#media[open]').count(),0)
 assert(!await page.getByText('QA <draft>').count())
 await sign('qa-owner')
 await page.goto(course)
 // A freshly uploaded file has no authored reading yet. Only its explicit source action
 // should be available. The viewer must never open a PDF automatically.
 const source=page.locator('#main [data-open-source]')
 await source.waitFor()
 const links=page.locator('#main a[data-resource]')
 assert.equal(await links.count(),1)
 const target=new URL(await links.first().getAttribute('href'),page.url())
 assert.equal(target.pathname,'/cphq-course.html')
 assert.equal(target.searchParams.get('lesson'),db.released[0].items[0].id)
 assert.equal(target.searchParams.get('lang'),'en')
 assert.equal((await page.locator('#lesson-title').textContent()).trim(),'QA <draft>')
 assert.equal(await page.locator('dialog[open], #main iframe, #main object, #main embed').count(),0)
 const sourceBox=await source.boundingBox()
 assert(sourceBox&&sourceBox.x>=-1&&sourceBox.x+sourceBox.width<=page.viewportSize().width+1)
 for(const [,title] of titles)assert(!await page.getByText(title).count())
 await shot('learner')
 await sign('qa-owner')
 await page.goto(admin)
 await action('slot').nth(7).click()
 await action('unpublish').click()
 await action('confirm').click()
 await page.locator('.admin-status.draft').waitFor()
 await page.goto(course)
 await page.locator('.course-empty').waitFor()
 assert.deepEqual(practiceState(),saved)
 console.log(name+': editor, roles, empty catalog, upload, publish, view, withdraw and practice isolation passed')
}
