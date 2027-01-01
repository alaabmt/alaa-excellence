import {courseRoute} from '../assets/cphq-lms/course.mjs'
import {learningModule,sections} from '../assets/cphq-lms/module.mjs'
import {hierarchy} from '../assets/cphq-lms/hierarchy.mjs'
import {outline} from '../assets/cphq-lms/outline.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {createProgress} from '../assets/cphq-lms/progress.mjs'

function device(){
  const rows=new Map()
  return {rows,getItem:key=>rows.get(key)??null,setItem:(key,value)=>rows.set(key,value)}
}
const clip={id:'v',revisionId:'r1',kind:'video',info:{duration:30}}
const part={id:'second',revisionId:'r2',kind:'video',info:{duration:60}}
const joined={...clip,info:{duration:90},parts:[clip,part]}
const reading={id:'book',revisionId:'r3',kind:'reading',info:{minutes:4,label:'Private reading title'}}
const quiz={id:'practice',kind:'practice',set:'sample',spec:{count:5}}
const items=[joined,reading,quiz]

test('Only the authenticated account and released versions see completion and resume hints',()=>{
  const storage=device()
  const session=(account='one',list=items)=>createProgress(account,list,'map',storage)
  const a=session()
  assert.equal(a.persistent,true)
  assert.equal(a.remaining(reading),240)
  a.mark(reading,true)
  a.visit(reading)
  assert.equal(session().last(),reading)
  assert.equal(session().remaining(reading),0)
  assert.equal(session('two').done(reading),false)
  assert.equal(session('two').last(),undefined)
  assert.equal(session('one',[quiz]).last(),undefined)
  const updated={...reading,revisionId:'new'}
  const b=session('one',[updated])
  assert.equal(b.last(),undefined)
  assert.equal(b.done(updated),false)
  assert.equal(b.done(reading),false)
  a.mark(reading,false)
  assert.equal(session().remaining(reading),240)
  assert.doesNotMatch(JSON.stringify([...storage.rows]),/Private reading title/)
})

test('The multipart video follows the player timeline and invalidates across replacements',()=>{
  const storage=device()
  const p=createProgress('one',items,'map',storage)
  assert.equal(p.remaining(joined),90)
  storage.setItem('cphq.position.one.second.r2','6')
  assert.equal(p.remaining(joined),54)
  storage.setItem('cphq.position.one.v.r1.second.r2','40.5')
  assert.equal(p.remaining(joined),49.5)
  storage.setItem('cphq.position.one.v.r1.second.r2','0')
  assert.equal(p.remaining(joined),90)
  p.mark(joined,true)
  p.visit(joined)
  assert.equal(p.remaining(joined),0)
  const revised={...joined,parts:[clip,{...part,revisionId:'new'}]}
  const q=createProgress('one',[revised],'map',storage)
  assert.equal(q.done(revised),false)
  assert.equal(q.last(),undefined)
  assert.equal(q.remaining(revised),90)
})

test('Practice stores only the latest aggregate for that assessment version',()=>{
  const storage=device()
  const load=release=>createProgress('one',items,release,storage)
  const a=load('map')
  assert.equal(a.score(quiz),null)
  a.mark(quiz,true,{correct:0,total:5,answers:'private'})
  assert.deepEqual(load('map').score(quiz),{correct:0,total:5})
  assert.doesNotMatch(JSON.stringify([...storage.rows]),/private/)
  a.mark(quiz,true,{correct:4,total:5})
  a.mark(reading,true)
  assert.deepEqual(load('map').score(quiz),{correct:4,total:5})
  assert.equal(load('new').score(quiz),null)
  assert.equal(load('new').done(quiz),false)
  assert.equal(load('new').done(reading),true)
})

test('Storage errors fall back to session state and malformed bookmarks do not reduce time',()=>{
  const storage=device()
  storage.setItem('cphq.position.one.v.r1','-15')
  storage.setItem('cphq.progress.one.v.r1','invalid')
  const p=createProgress('one',[clip],'map',storage)
  assert.equal(p.remaining(clip),30)
  storage.getItem=storage.setItem=()=>{throw Error('unavailable')}
  p.mark(clip,true)
  p.visit(clip)
  assert.equal(p.persistent,false)
  assert.equal(p.last(),clip)
  assert.equal(p.done(clip),true)
  p.mark(clip,false)
  assert.equal(p.remaining(clip),30)
})

test('The module view groups only adjacent activities and counts the domain introduction once',()=>{
  const pair=(code,en)=>({ar:'عنوان '+code,en,code})
  const plan={path:[pair('3','Domain name'),pair('B','Topic'),pair('3.B.1','Lesson title')],code:'3.B.1',
    course:pair('C','Course'),open:['hello','intro'],labels:{hello:pair('C','Orientation'),intro:pair('D','Overview')}}
  const planned=code=>pair(code,'Pending '+code)
  plan.upcomingLessons=['3.B.1','3.B.2','3.B.2','3.B.3','3.B.4','3.C.5','3.B.4"','3.B.0'].map(planned)
  const clip=(id,seconds)=>({id,kind:'video',revisionId:id,info:{duration:seconds}})
  const opening=[clip('hello',600),clip('intro',60)]
  const steps=[clip('main',120),{id:'article',kind:'reading',revisionId:'r',info:{minutes:4}},clip('review',60),
    {id:'practice',kind:'practice',set:'hqp'}].map((item,i)=>({...item,step:i+1,
    spec:{...pair(String(i+1),'Activity '+(i+1)),optional:i===1,textEn:'A < B'}}))
  const tree={plan,steps,opening,practice:steps.at(-1),tools:[],other:[],archive:[],extras:{id:'resources',title:'Materials'}}
  const esc=s=>String(s).replaceAll('<','&lt;')
  const api={t:(_,en)=>en,icon:()=>'',escape:esc}
  const view=learningModule(tree,api,hierarchy(plan,api,esc),{format:esc,ref:()=>'',meta:()=>''})
  assert.deepEqual(sections(steps).map(g=>g.kind),['video','reading','review'])
  assert.deepEqual(sections(steps).flatMap(g=>g.items),steps)
  const html=view.render()
  assert.match(html,/<details class="strategy-card" data-subdomain="B" data-fold="subdomain" open>/)
  assert.deepEqual(Array.from(html.matchAll(/class="lesson-item[^"]*"[^>]*data-code="([^"]+)"/g),m=>m[1]),
    ['3.B.1','3.B.2','3.B.3','3.B.4'])
  assert.equal(html.match(/<details class="lesson-item"/g)?.length,1)
  assert.equal(html.match(/Not yet published/g)?.length,3)
  assert.ok(html.indexOf('Overview')<html.indexOf('class="strategy-card"'))
  assert.ok(html.indexOf('data-code="3.B.1"')<html.indexOf('step-row'))
  assert.ok(html.lastIndexOf('step-row')<html.indexOf('data-code="3.B.2"'))
  assert.ok(html.indexOf('Orientation')<html.indexOf('Domain name'))
  assert.match(html,/4 min of videos left/)
  assert.match(html,/4 min of reading left/)
  assert.match(html,/value="0" max="4"/)
  assert.doesNotMatch(html,/A &lt; B|module-objectives/)
  // The lesson still owns its activity instructions.
  assert.match(hierarchy(plan,api,esc).heading(steps[0],'1',''),/A &lt; B/)
  view.progress.mark(steps[1],true)
  assert.match(view.render(),/value="0" max="4"/)
  view.progress.mark(opening[1],true)
  assert.match(view.render(),/value="1" max="4"/)
  assert.match(view.render(),/3 min of videos left/)
})

test('A second lesson opens only for released activities and tracks its two videos independently',()=>{
  const topic=code=>({code,ar:'عنوان '+code,en:'Topic '+code})
  const plan={code:'1.A.1',path:['1','A','1.A.1'].map(topic),course:{modules:[topic('1')]},
    upcomingLessons:['1.A.2','1.A.3','1.A.4'].map(topic),tools:['map'],steps:[
      {items:['advice'],ar:'المشورة',en:'Advice'},
      {items:['plan'],lessonCode:'1.A.2',ar:'خطة العمل',en:'Action plan'},
      {items:['clinic'],lessonCode:'1.A.2',group:'review',ar:'تحليل الأسئلة',en:'Exam clinic'}
    ]}
  const video=(id,duration)=>({id,revisionId:id+'1',kind:'video',info:{duration}})
  const map={id:'map',kind:'reading',revisionId:'map1',info:{format:'map',plan}}
  const rows=html=>Array.from(html.matchAll(/class="module-row[^"]*" data-go="([^"]+)"/g),m=>m[1])
  for(const lang of ['ar','en']){
    const api={t:(ar,en)=>lang==='ar'?ar:en,icon:()=>'',escape:String}
    const path=hierarchy(plan,api,String)
    const render=(videos,options={})=>{
      const tree=outline([{items:[map,video('advice',60),...videos]}],api.t)
      const view=learningModule(tree,api,path,{format:String,ref:i=>'data-go="'+i.id+'"',meta:()=>'',map:tree.tools[0],...options})
      return {view,steps:tree.steps,html:view.render()}
    }
    assert.equal(render([]).html.match(/pending-lesson/g)?.length,3)
    assert.doesNotMatch(render([]).view.navigation(),/data-code="1\.A\.2"/)
    const {view,steps,html}=render([video('clinic',644),video('plan',773)])
    const cards=html.split(/(?=<(?:details|div) class="lesson-item)/).slice(1)
    assert.deepEqual(cards.map(s=>s.match(/data-code="([^"]+)"/)[1]),['1.A.1','1.A.2','1.A.3','1.A.4'])
    assert.deepEqual(cards.map(s=>s.startsWith('<details')), [true,true,false,false])
    assert.deepEqual(rows(html),['advice','map','resources','plan','clinic'])
    assert.deepEqual(rows(cards[1]),['plan','clinic'])
    const nav=view.navigation().split('<details class="nav-lesson"').slice(1)
    const links=html=>Array.from(html.matchAll(/data-go="([^"]+)"/g),m=>m[1])
    assert.equal(nav.length,2)
    assert.match(nav[0],/^ data-code="1\.A\.1">/)
    assert.match(nav[1],/^ data-code="1\.A\.2">/)
    assert.deepEqual(links(nav[0]),['advice','map','resources'])
    assert.deepEqual(links(nav[1]),['plan','clinic'])
    assert.equal(nav[1].match(/<details class="nav-section"/g)?.length,2)
    for(const [i,body] of nav.entries()){
      const summary=body.split('</summary>')[0]
      assert.ok(summary.includes('عنوان 1.A.'+(i+1)))
      assert.ok(summary.includes('Topic 1.A.'+(i+1)))
    }
    assert.match(cards[1],lang==='ar'?/نشاطان[^]*شرح الدرس[^]*خطة العمل[^]*المراجعة والتدريب[^]*تحليل الأسئلة/
      :/2 activities[^]*Video lessons[^]*Action plan[^]*Review and practice[^]*Exam clinic/)
    assert.match(html,/value="0" max="3"/)
    const file={id:'published',mime:'application/pdf',size:245,code:'1.A.2',title:'دليل',en:'Guide',published:true}
    const withFiles=render([video('clinic',644),video('plan',773)],{
      owner:true,sessionFiles:[file,{...file,id:'draft',published:false}],
      domainParts:[{...topic('1.B'),topics:[topic('1.B.1')]}]
    })
    for(const output of [withFiles.html,withFiles.view.navigation()]){
      assert.match(output,/data-subdomain="A"/)
      assert.match(output,/is-planned" data-subdomain="B"/)
      assert.deepEqual(Array.from(output.matchAll(/class="session-kit" data-session="([^"]+)"/g),m=>m[1]),['1.A.1','1.A.2'])
      assert.equal(output.match(/data-download-resource=/g)?.length,1)
      assert.ok(output.indexOf('data-download-resource="published"')>output.indexOf('data-session="1.A.2"'))
      assert.doesNotMatch(output,/data-download-resource="draft"/)
    }
    assert.deepEqual(rows(withFiles.html),rows(html))
    assert.match(withFiles.html,/value="0" max="3"/)
    const [first,main,clinic]=steps
    view.progress.mark(main,true)
    assert.equal(view.progress.done(first),false)
    assert.equal(view.progress.remaining(main),0)
    assert.equal(view.progress.remaining(clinic),644)
    assert.match(view.render(),/value="1" max="3"/)
  }
})

test('Course, active module and future outlines have distinct destinations and preserve lesson links',()=>{
  const modules=Array.from({length:7},(_,i)=>({code:String(i+1)}))
  const resolve=s=>courseRoute(new URL('https://example.org/cphq-course.html'+s),modules,'1')
  for(const lang of ['ar','en']){
    const root='?lang='+lang
    assert.deepEqual(resolve(root),{page:'course'})
    assert.equal(resolve(root+'&module=1').page,'module')
    for(const selected of modules.slice(1)){
      assert.deepEqual(resolve(root+'&module='+selected.code),{page:'preview',selected})
    }
    for(const value of ['','-1','0','8','1.2','x','toString'])assert.equal(resolve(root+'&module='+value).page,'course')
    for(const suffix of ['&lesson=practice','&lesson=resources','&lesson=sample','#lesson-practice','#course-files']){
      assert.equal(resolve(root+suffix).page,'activity')
      assert.equal(resolve(root+'&module=4'+suffix).page,'activity')
    }
  }
})

test('Domain goals follow the selected domain and language, independently of task instructions',()=>{
  const plan={code:'3.B.1',path:[{code:'3'},{code:'B'},{code:'3.B.1'}],
    course:{modules:[
      {code:'1',aim:{ar:'خطأ',en:'Wrong module'}},
      {code:'3',aim:{ar:'هدف المجال',en:'Domain aim'},outcomes:[
        {ar:'مهارة أولى',en:'Skill <one>'},{ar:'مهارة ثانية',en:'Skill two'}
      ]}
    ]},labels:{intro:{text:'شاهد الفيديو',textEn:'Watch the video'}}}
  const opening=[{id:'intro',kind:'video',revisionId:'intro1',title:'Introduction'}]
  const task={id:'work',kind:'reading',revisionId:'reading1',spec:{ar:'نشاط',en:'Task',text:'اقرأ المثال',textEn:'Read the example'}}
  const tree={plan,opening,steps:[task],other:[],tools:[],extras:{id:'resources',title:'Materials'}}
  const escape=value=>String(value).replaceAll('<','&lt;').replaceAll('>','&gt;')
  for(const lang of ['ar','en']){
    const api={t:(ar,en)=>lang==='ar'?ar:en,icon:()=>'',escape}
    const view=learningModule(tree,api,hierarchy(plan,api,escape),{format:escape,ref:()=>'',meta:()=>''})
    const html=view.render()
    assert.doesNotMatch(html,/Wrong module|خطأ|شاهد الفيديو|Watch the video|Read the example|اقرأ المثال/)
    assert.match(html,lang==='ar'?/هدف المجال[^]*مهارة أولى[^]*مهارة ثانية/:/Domain aim[^]*Skill &lt;one&gt;[^]*Skill two/)
    assert.doesNotMatch(html,lang==='ar'?/Skill two/:/مهارة ثانية/)
  }
})

test('A combined practice appears once under its own subdomain and leaves other topics planned',()=>{
  const topic=code=>({code,ar:'عنوان '+code,en:'Topic '+code})
  const entry={...topic('1.B.1'),displayCode:'1.B.1 + 1.B.3'}
  const domainParts=[{...topic('1.B'),topics:[1,2,3,4,5].map(n=>topic('1.B.'+n))}]
  const plan={code:'1.A.1',path:['1','A','1.A.1'].map(topic),course:{modules:[topic('1')]},
    upcomingLessons:[entry],tools:['map'],steps:[
      {items:['intro'],ar:'مقدمة',en:'Intro'},
      {items:[],lessonCode:entry.code,ar:'تدريب',en:'Practice',set:'practice-1-6',sets:['practice-1-6','practice-1-8'],count:10}
    ]}
  const map={id:'map',kind:'reading',revisionId:'map1',info:{format:'map',plan}}
  for(const lang of ['ar','en']){
    const api={t:(ar,en)=>lang==='ar'?ar:en,icon:()=>'',escape:String}
    const tree=outline([{items:[map,{id:'intro',revisionId:'i',kind:'reading',info:{}}]}],api.t)
    const view=learningModule(tree,api,hierarchy(plan,api,String),{
      map,domainParts,format:String,ref:i=>'data-go="'+i.id+'"',meta:()=>''})
    assert.deepEqual(tree.steps.map(i=>view.lessonFor(i).part.code),['A','B'])
    for(const html of [view.render(),view.navigation()]){
      const [first,second]=html.split('data-subdomain="B"')
      assert.doesNotMatch(first,/data-go="practice-1-6"/)
      assert.equal(second.match(/data-go="practice-1-6"/g)?.length,1)
      assert.ok(second.includes(entry.displayCode))
      assert.deepEqual(Array.from(second.matchAll(/<li><bdi dir="ltr">([^<]+)</g),m=>m[1]),['1.B.2','1.B.4','1.B.5'])
    }
  }
})
