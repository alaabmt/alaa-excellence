import {change, counts, valid, LIMIT, MAX_ITEMS} from './model.mjs?v=2'

const kinds = ['video', 'reading', 'quiz']
const formats = {mp4:'video/mp4', webm:'video/webm', pdf:'application/pdf'}
const resourceTypes = {
  'application/pdf':'PDF',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document':'DOCX',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':'XLSX',
  'text/csv':'CSV'
}
const mib = 1024 * 1024
const unsafe = /[\u0000-\u001f\u007f-\u009f\u2028-\u202e\u2066-\u2069]/
const bytes = n => n < mib ? Math.ceil(n/1024)+' KB' : +(n/mib).toFixed(2)+' MB'

export function mount(root, initialState, api) {
  const {t, icon, escape:esc, notify} = api
  if (!valid(initialState.outline)) throw new Error(t('تعذّر قراءة هيكل الكورس.','Could not read the course outline.'))
  let state = initialState, selected = state.outline.modules[0]?.id
  let active = true, pending = false, uploadController = null, onConfirm = null
  let trigger, focusSlot, editingItem
  const requestedSession = new URLSearchParams(location.search).get('session')
  let sessionCode = requestedSession || state.sessions?.[0]?.code
  const directResources = Boolean(requestedSession || location.hash==='#session-resources')
  const session = () => state.sessions?.find(s=>s.code===sessionCode)
  const sessionName = s => t(s.ar,s.en) || s.ar || s.en || ''
  const sessionFiles = () => (state.sessionFiles || []).filter(f=>f.code===sessionCode)
  const undo = []
  const dialog = document.createElement('dialog')
  dialog.className = 'lms-admin-popup'
  dialog.setAttribute('aria-labelledby','admin-dialog-heading')
  document.body.append(dialog)
  const mod = () => state.outline.modules.find(m => m.id === selected)
  const asset = item => state.assets[item.id] || {}
  const occupied = item => Boolean(asset(item).draft || asset(item).live)
  const name = (m,i) => m.title ? '<bdi>'+esc(m.title)+'</bdi>' : t('الوحدة ','Module ')+(i+1)
  const kindName = kind => ({
    video:t('فيديو','Video'), reading:t('قراءة','Reading'), quiz:t('اختبار','Quiz')
  })[kind]
  const label = item => {
    const siblings = mod().items.filter(i => i.kind === item.kind)
    return kindName(item.kind)+' '+(siblings.indexOf(item)+1)+(item.kind==='reading'?' <bdi class="pdf">PDF</bdi>':'')
  }
  const typeIcon = kind => '<span class="type '+kind+'">'+icon(kind)+'</span>'
  const button = (act, html, cls='', id='', disabled=false, extra='') =>
    '<button type="button" data-action="'+act+'" data-id="'+id+'" class="'+cls+'" '+(disabled?'disabled ':'')+extra+'>'+html+'</button>'
  const tool = (act,ic,title,cls='icon-btn',disabled=false) =>
    button(act,icon(ic),cls,'',disabled,'aria-label="'+esc(title)+'" title="'+esc(title)+'"')
  const option = (act,ic,title,disabled=false,cls='') =>
    button(act,icon(ic)+title,'option '+cls,'',disabled)
  const reload = () => button('reload',t('تحديث البيانات','Reload course'),'link')
  const cancel = () => button('close',t('إلغاء','Cancel'),'secondary')
  const status = () => pending ? t('جارٍ الحفظ…','Saving…') : t('محفوظ في حسابك','Saved to your account')
  const published = () => Object.values(state.assets).filter(x=>x.live).length
  function hero() {
    const totals = counts(state.outline)
    const stats = [
      ['modules',state.outline.modules.length,t('الوحدات','Modules')],
      ['video',totals.video,t('خانات الفيديو','Video slots')],
      ['reading',totals.reading,t('القراءات','Readings')],
      ['quiz',totals.quiz,t('الاختبارات','Quizzes')]
    ]
    return '<section class="hero"><div><div class="course-kind">'+t('إدارة الكورس','Course editor')+'</div>'+
      '<div class="heading"><h1 dir="ltr">CPHQ</h1><span class="badge">'+(published()?t('المنشور ','Published ')+published():t('مسوّدة','Draft'))+'</span></div>'+
      '<div class="stats">'+stats.map(([k,n,title])=>'<span>'+icon(k)+title+' <bdi>'+n+'</bdi></span>').join('')+
      '</div></div><img src="/assets/cphq-lms/books.svg" class="books" alt=""></section>'
  }
  function sidebar() {
    const list = state.outline.modules
    const add = t('إضافة وحدة','Add module')
    return '<aside class="panel"><div class="side-head"><h2>'+t('وحدات الكورس','Course modules')+'</h2>'+
      tool('newModule','plus',add,'icon-btn light',list.length>=LIMIT)+'</div>'+
      '<div class="module-list">'+list.map((m,i)=>button('module',
        '<span class="number" aria-hidden="true">'+String(i+1).padStart(2,'0')+'</span>'+
        '<span class="module-name">'+name(m,i)+'</span>'+
        '<span class="tiny-count" aria-label="'+m.items.length+t(' خانات',' slots')+'">'+m.items.length+'</span>',
        'module',m.id,false,'aria-current="'+(m.id===selected)+'"')).join('')+'</div>'+
      (list.length>=LIMIT?'<p class="hint">'+t('بلغت الحد الأقصى للوحدات.','Module limit reached.')+'</p>':button('newModule',icon('plus')+add,'dashed'))+'</aside>'
  }
  function row(item) {
    const {live,draft} = asset(item)
    const title = (draft || live)?.title || item.title
    const text = live && draft ? t('تحديث خاص','New draft') : draft ? t('مسوّدة','Draft') :
      live ? t('منشور','Published') : item.title ? t('في الخطة','Planned') :
      item.kind==='quiz' ? t('فارغة','Empty') : t('رفع ملف','Upload')
    const badge = draft ? 'draft' : live ? 'live' : item.title ? 'planned' : item.kind==='quiz' ? 'empty' : 'upload'
    return '<li>'+button('slot',
      typeIcon(item.kind)+'<span class="item-name"><span class="item-kind">'+label(item)+'</span>'+
      (title?'<bdi class="admin-item-title" dir="auto">'+esc(title)+'</bdi>':'')+
      '</span><span class="admin-status '+badge+'">'+text+'</span>'+icon('more'),'row',item.id)+'</li>'
  }
  function editor() {
    const m = mod()
    if (!m) return '<section class="panel blank">'+icon('modules')+'<h2 tabindex="-1" id="admin-current">'+
      t('لم تُضف وحدات بعد','No modules yet')+'</h2>'+button('newModule',icon('plus')+t('إضافة وحدة','Add module'),'primary')+'</section>'
    const full = m.items.length >= MAX_ITEMS
    return '<section class="panel editor"><div class="editor-head"><div class="title-block"><div class="inline">'+
      '<h2 id="admin-current" tabindex="-1">'+name(m,state.outline.modules.indexOf(m))+'</h2>'+
      tool('editModule','edit',t('تعديل الوحدة وترتيبها','Edit or move module'))+'</div><p>'+
      t('اختر خانة لتعديل عنوانها أو رفع ملف. تظلّ الخطة خاصة.','Choose a slot to edit its title or upload a file. The plan stays private.')+'</p></div>'+
      button('newItem',icon('plus')+t('إضافة خانة','Add slot'),'primary','',full)+'</div>'+
      (full?'<p class="admin-note">'+t('بلغت الحد الأقصى للخانات.','Slot limit reached.')+'</p>':'')+
      (m.items.length?'<ol class="items">'+m.items.map(row).join('')+'</ol>':'<div class="blank">'+icon('modules')+'<h3>'+t('الوحدة فارغة','Empty module')+'</h3></div>')+
      '</section>'
  }
  function resourceRow(file) {
    const title = t(file.title,file.en||file.title)
    const act = (name,txt,style) => button(name,txt,style,esc(file.id),false,
      'aria-label="'+esc(txt+' · '+title)+'"')
    return `<li>
      <div class="support-heading">
        <strong><bdi dir="auto">${esc(title)}</bdi></strong>
        <span class="admin-status ${file.published?'live':'draft'}">${file.published?t('منشور','Published'):t('مسوّدة خاصة','Private draft')}</span>
      </div>
      <div class="support-tools"><bdi dir="ltr">${esc(resourceTypes[file.mime]||'')} · ${bytes(file.size)}</bdi>
        ${act('downloadSupport',t('تنزيل','Download'),'link')}
        ${file.published ? act('unpublishSupport',t('إلغاء النشر','Unpublish'),'secondary')
        :act('discardSupport',t('حذف المسوّدة','Discard draft'),'link danger')+
          act('publishSupport',t('نشر في الدرس','Publish in session'),'primary')}
      </div>
    </li>`
  }
  function resources(open) {
    if(!state.sessions?.length) return ''
    const current=session()
    const files=current?sessionFiles():[]
    const options=state.sessions.map(s=>
      `<option value="${esc(s.code)}"${s===current?' selected':''}>&#x2066;${esc(s.code)}&#x2069; · ${esc(sessionName(s))}</option>`).join('')
    return `<details class="panel" id="session-resources" ${open?'open':''}>
      <summary>${icon('reading')}<span>${t('ملفات وأدوات الدرس','Session resources')}</span>${icon('down')}</summary>
      <div class="support-content">
        <label for="resource-session">${t('اختر الدرس','Choose a session')}</label>
        <div class="support-controls">
          <select id="resource-session">${current?'':'<option value="" disabled selected>'+t('اختر درسًا من القائمة','Select an available session')+'</option>'}${options}</select>
          ${button('addSupport',icon('plus')+t('إضافة ملف','Add file'),'primary','',!current)}
        </div>
        ${current ? `<p class="support-name" aria-live="polite"><bdi dir="ltr">${esc(current.code)}</bdi> · ${esc(sessionName(current))}</p>`:''}
        ${files.length?`<ul class="support-list">${files.map(resourceRow).join('')}</ul>`:
          current?`<p class="support-empty">${t('لم تُضف ملفات إلى هذا الدرس بعد.','No files have been added to this session yet.')}</p>`:''}
      </div>
    </details>`
  }
  function changeSession(e){
    if(e.target.id!=='resource-session' || pending || !active)return
    sessionCode=e.target.value
    const url=new URL(location.href)
    url.searchParams.set('session',sessionCode)
    history.replaceState(history.state,'',url)
    render()
    root.querySelector('#resource-session')?.focus({preventScroll:true})
  }
  function render() {
    const open=root.querySelector('#session-resources')?.open ?? directResources
    root.innerHTML = '<div class="lms-admin">'+hero()+
      '<div class="status-line"><span role="status">'+icon('saved')+'<span id="admin-save">'+status()+'</span></span><div>'+
      button('undo',icon('undo')+t('تراجع عن تعديل الهيكل','Undo outline edit'),'link','',!undo.length)+
      button('export',icon('download')+t('تنزيل الهيكل','Export outline'),'link')+'</div></div>'+
      '<div class="admin-error" role="alert" hidden></div>'+resources(open)+'<div class="grid">'+sidebar()+editor()+'</div></div>'
    const language=document.querySelector('#course-header a.language')
    if(language && session() && open)language.href='?lang='+t('en','ar')+'&session='+encodeURIComponent(sessionCode)
    const current = root.querySelector('.module[aria-current="true"]')
    if (current) {
      const panel=current.parentElement
      const a=current.getBoundingClientRect(), b=panel.getBoundingClientRect()
      if(a.right>b.right || a.left<b.left) panel.scrollLeft+=a.left-b.left+(a.width-b.width)/2
      if(a.bottom>b.bottom || a.top<b.top) panel.scrollTop+=a.top-b.top+(a.height-b.height)/2
    }
  }
  function focusControl(preferHeading=false) {
    const node = !preferHeading && (focusSlot
      ? root.querySelector('[data-action="slot"][data-id="'+focusSlot+'"]')
      : trigger?.isConnected ? trigger : root.querySelector('[data-action="editModule"]'))
    ;(node || root.querySelector('#admin-current'))?.focus({preventScroll:!preferHeading})
    if(preferHeading && innerWidth<=800) root.querySelector('#admin-current')?.scrollIntoView({block:'start'})
  }
  function close() {
    if (dialog.open) dialog.close()
    dialog.replaceChildren()
    editingItem=null
    onConfirm=null
    if(active) focusControl()
  }
  function show(title,html) {
    dialog.innerHTML = '<div class="dialog-head"><h2 id="admin-dialog-heading">'+title+'</h2>'+
      tool('close','close',t('إغلاق','Close'))+'</div>'+html+'<div class="admin-error" role="alert" hidden></div>'
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop=0
    const initialFocus=dialog.querySelector('.admin-revision') ? dialog.querySelector('[data-action="close"]')
      : dialog.querySelector('input') || dialog.querySelector('[data-action="close"]')
    initialFocus?.focus({preventScroll:true})
  }
  function confirmAction(title,detail,handler,danger=false) {
    onConfirm=handler
    show(title,'<p class="explain">'+detail+'</p><div class="actions">'+cancel()+
      button('confirm',title,'primary'+(danger?' red':''))+'</div>')
    dialog.querySelector('.secondary')?.focus()
  }
  function fail(message,recover=false) {
    const alert=(dialog.open?dialog:root).querySelector('.admin-error')
    alert.textContent=message
    if(recover) alert.insertAdjacentHTML('beforeend',reload())
    alert.hidden=false
    alert.scrollIntoView({block:'nearest'})
  }
  function editModule(add) {
    const m=mod(), list=state.outline.modules, index=list.indexOf(m)
    const locked=!add && m.items.some(occupied)
    show(add?t('إضافة وحدة','Add module'):t('تعديل الوحدة','Edit module'),
      '<form id="module-form" data-add="'+add+'"><label for="module-title">'+t('اسم الوحدة (اختياري)','Module name (optional)')+'</label>'+
      '<input id="module-title" dir="auto" name="title" maxlength="80" autocomplete="off" placeholder="'+t('الوحدة ','Module ')+(add?list.length+1:index+1)+'">'+
      '<p class="hint">'+(add?t('تبدأ الوحدة بست خانات فيديو وقراءة واختبار.','The module starts with six video slots, one reading and one quiz.'):
        t('اترك الاسم فارغًا لاستخدام رقم الوحدة.','Leave the name blank to use the module number.'))+'</p>'+
      '<div class="actions"><button type="submit" class="primary">'+(add?t('إضافة','Add'):t('حفظ الاسم','Save name'))+'</button>'+cancel()+'</div></form>'+
      (add?'':'<div class="options">'+option('moduleUp','up',t('نقل لأعلى','Move up'),index<=0)+
        option('moduleDown','down',t('نقل لأسفل','Move down'),index===list.length-1)+
        option('copyModule','copy',t('نسخ الهيكل دون الملفات','Duplicate structure only'),list.length>=LIMIT)+
        option('deleteModule','remove',t('حذف الوحدة','Remove module'),locked,'danger')+'</div>'+
        (locked?'<p class="hint">'+t('لا يمكن حذف وحدة تحتوي على ملفات.','Remove attached files before deleting this module.')+'</p>':'')))
    if(!add) dialog.querySelector('input').value=m.title
  }
  function revisionCard(rev,draft,other) {
    const tag=draft?t('مسوّدة خاصة','Private draft'):t('منشور','Published')
    return '<section class="admin-revision"><span class="admin-status '+(draft?'draft':'live')+'">'+tag+'</span>'+
      '<h3><bdi>'+esc(rev.title)+'</bdi></h3><bdi dir="ltr">'+bytes(rev.size)+'</bdi>'+
      '<div class="actions">'+button(draft?'previewDraft':'previewLive',t('معاينة','Preview'),'secondary')+
      (draft?button('publish',t('نشر','Publish'),'primary')+button('discard',t('حذف المسوّدة','Discard draft'),'link danger')
      :button('unpublish',t('إلغاء النشر','Unpublish'),'link danger','',Boolean(other)))+'</div>'+
      (!draft && other?'<p class="hint">'+t('احذف المسوّدة الجديدة قبل إلغاء نشر هذه النسخة.','Discard the new draft before unpublishing this version.')+'</p>':'')+
      '</section>'
  }
  function planForm() {
    return '<form id="plan-form">'+
      '<label for="plan-title">'+t('العنوان في الخطة','Planned title')+'</label>'+
      '<input id="plan-title" name="title" dir="auto" maxlength="120" autocomplete="off" aria-describedby="plan-hint">'+
      '<p id="plan-hint" class="hint">'+t('العنوان خاص بك. لمسحه، اترك الحقل فارغًا واحفظه.','Only you see this title. To remove it, save the field empty.')+'</p>'+
      '<button class="secondary" type="submit" data-action="savePlan">'+t('حفظ العنوان فقط','Save title only')+'</button></form>'
  }
  function uploadForm(item,live) {
    const video=item.kind==='video'
    const accept=video?'.mp4,.webm,video/mp4,video/webm':'.pdf,application/pdf'
    const types=video?'MP4 / WebM':'PDF'
    return '<form id="upload-form">'+
      '<p class="hint">'+(live?t('تظل النسخة المنشورة متاحة حتى تنشر البديل.','The current version remains available until you publish its replacement.'):
      t('ارفع ملفًا واحدًا، ثم عاينه قبل النشر.','Upload one file and preview it before publishing.'))+'</p>'+
      '<label for="asset-title">'+t('عنوان الدرس عند النشر','Title for learners when published')+'</label>'+
      '<input id="asset-title" name="title" dir="auto" maxlength="120" required autocomplete="off">'+
      '<label for="asset-file">'+(video?t('ملف الفيديو','Video file'):t('ملف القراءة','Reading file'))+'</label>'+
      '<input id="asset-file" type="file" name="file" accept="'+accept+'" required aria-describedby="upload-limit">'+
      '<p id="upload-limit" class="hint"><bdi dir="ltr">'+types+'</bdi> · '+t('الحد الأقصى ','Maximum ')+'<bdi dir="ltr">'+bytes(state.limit)+'</bdi></p>'+
      '<div class="actions"><button type="submit" class="primary" data-action="upload">'+t('رفع كمسوّدة','Upload draft')+'</button>'+cancel()+'</div>'+
      progressControls()
  }
  function progressControls() {
    return '<div class="admin-transfer" hidden><progress max="100" value="0" aria-label="'+t('تقدّم الرفع','Upload progress')+'"></progress>'+
      '<span role="status"></span>'+button('cancelUpload',t('إلغاء الرفع','Cancel upload'),'link danger')+'</div></form>'
  }
  function addSupport() {
    const current=session()
    if(!current)return
    show(t('إضافة ملف للدرس','Add a session resource'),
      `<form id="resource-form">
        <p class="support-context"><bdi dir="ltr">${esc(current.code)}</bdi> · ${esc(sessionName(current))}</p>
        <label for="resource-title-input">${t('عنوان الملف','File title')}</label>
        <input id="resource-title-input" name="title" maxlength="120" dir="auto" required autocomplete="off">
        <label for="resource-en">${t('العنوان بالإنجليزية (اختياري)','English title (optional)')}</label>
        <input id="resource-en" name="en" maxlength="120" dir="ltr" autocomplete="off">
        <label for="resource-file">${t('المستند أو الأداة','Document or tool')}</label>
        <input id="resource-file" name="file" type="file" accept=".pdf,.docx,.xlsx,.csv" required aria-describedby="support-limit">
        <p class="hint" id="support-limit"><bdi dir="ltr">PDF · DOCX · XLSX · CSV</bdi> · ${t('حتى 20 ميغابايت','Up to 20 MB')}</p>
        <p class="hint">${t('لن يظهر الملف في الدرس حتى تنشره.','The file stays private until you publish it in this session.')}</p>
        <div class="actions"><button type="submit" class="primary" data-action="uploadSupport">${t('رفع كمسوّدة','Upload draft')}</button>${cancel()}</div>`+
      progressControls())
  }
  function slot(item) {
    editingItem=item
    const {draft,live}=asset(item)
    const siblings=mod().items.filter(i=>i.kind===item.kind), index=siblings.indexOf(item)
    show(label(item),planForm()+
      (item.kind==='quiz'?'<p class="hint">'+t('هذه الخانة مخصّصة لاختبار الوحدة. لا تقبل ملفات.','This slot is reserved for the module quiz. File uploads are unavailable here.')+'</p>':
       (draft?revisionCard(draft,true,live):'')+(live?revisionCard(live,false,draft):'')+(!draft?uploadForm(item,live):''))+
      '<div class="options">'+option('slotUp','up',t('نقل لأعلى','Move up'),index===0)+
      option('slotDown','down',t('نقل لأسفل','Move down'),index===siblings.length-1)+
      option('deleteItem','remove',t('حذف الخانة','Remove slot'),occupied(item),'danger')+'</div>'+
      (occupied(item)?'<p class="hint">'+t('لا يمكن حذف خانة تحتوي على ملف.','Remove the attached file before deleting this slot.')+'</p>':''))
    dialog.querySelector('#plan-title').value=item.title || ''
    const uploadTitle=dialog.querySelector('#asset-title')
    if(uploadTitle) uploadTitle.value=live?.title || item.title || ''
  }
  function setBusy(value) {
    pending=value
    api.busy(value)
    const saving=root.querySelector('#admin-save')
    if (saving) saving.textContent=status()
    for(const zone of [root,dialog]) {
      zone.setAttribute('aria-busy',String(value))
      if(value) {
        zone.querySelectorAll('button:enabled,input:enabled,select:enabled').forEach(control=>{
          if(control.dataset.action!=='cancelUpload') {
            control.setAttribute('data-saving','')
            control.disabled=true
          }
        })
        zone.querySelectorAll('.admin-error').forEach(node=>{node.hidden=true})
      } else {
        zone.querySelectorAll('[data-saving]').forEach(control=>{
          control.removeAttribute('data-saving')
          control.disabled=false
        })
      }
    }
  }
  async function save(operation,success,message) {
    if(pending || !active) return
    setBusy(true)
    let next
    try {
      next=await operation()
      if(!active) return
      if(!next || !valid(next.outline)) throw new Error(t('تعذّر التحقق من الحفظ.','Could not verify that your changes were saved.'))
    } catch(error) {
      if(active) {
        const aborted=uploadController?.signal.aborted
        fail(aborted?t('أُلغيت عملية الرفع. حدّث البيانات للتحقق من الحالة.','Upload canceled. Reload the course to check its status.'):
          error.message || t('تعذّر الحفظ.','Unable to save.'),true)
      }
      return
    } finally {
      uploadController=null
      if(active) {
        setBusy(false)
        const progress=dialog.querySelector('.admin-transfer')
        if(progress) progress.hidden=true
      }
    }
    const resourceAction=trigger?.closest('#session-resources')
    state=next
    close()
    success()
    render()
    if(resourceAction) root.querySelector('#session-resources [data-action="addSupport"]')?.focus()
    else focusControl(!focusSlot)
    notify(message)
  }
  function update(action) {
    const prior={outline:state.outline, selected}
    const index=state.outline.modules.indexOf(mod())
    const reverting=action.type==='undo'
    let outline
    try {
      outline=reverting?undo.at(-1).outline:change(state.outline,{...action,mid:selected})
    } catch {
      fail(t('تعذّر إجراء التعديل. تحقّق من الاسم أو عدد الخانات.','Check the module name or slot count and try again.'))
      return
    }
    save(()=>api.request('outline',{version:state.version,outline}),()=>{
      if(reverting) {
        selected=undo.pop().selected
        focusSlot=null
        return
      }
      undo.push(prior)
      if(undo.length>24) undo.shift()
      if(action.type==='addModule') selected=outline.modules.at(-1).id
      if(action.type==='duplicateModule') selected=outline.modules[index+1].id
      if(action.type==='removeModule') selected=outline.modules[Math.min(index,outline.modules.length-1)]?.id
      if(action.type==='addItem') focusSlot=mod().items.filter(i=>i.kind===action.kind).at(-1).id
      if(action.type==='removeItem') focusSlot=null
    },reverting?t('تم التراجع عن التعديل.','Edit undone.'):action.type==='renameItem'?
       t('حُفظ التعديل في الخطة الخاصة.','Private plan updated.'):t('تم حفظ الهيكل.','Outline saved.'))
  }
  function upload(form) {
    const item=editingItem, title=form.elements.title.value.trim()
    const file=form.elements.file.files[0]
    if(!title || title.length>120 || unsafe.test(title)) {
      fail(t('أدخل عنوانًا صالحًا لا يتجاوز 120 حرفًا.','Enter a valid title of up to 120 characters.'))
      return
    }
    const ext=file?.name.match(/\.(mp4|webm|pdf)$/i)?.[1].toLowerCase()
    if(!ext || (item.kind==='reading'?ext!=='pdf':item.kind!=='video'||ext==='pdf') ||
       (file.type && file.type!==formats[ext])) {
      fail(item.kind==='reading'?t('اختر ملف PDF.','Choose a PDF file.'):t('اختر فيديو بصيغة MP4 أو WebM.','Choose an MP4 or WebM video.'))
      return
    }
    if(!file.size || file.size>state.limit) {
      fail(t('الملف فارغ أو أكبر من الحد المسموح.','The file is empty or exceeds the upload limit.'))
      return
    }
    startTransfer(form,api.upload,{itemId:item.id,title,file},
      t('حُفظت مسوّدة خاصة. يمكنك معاينتها الآن.','Private draft saved. You can preview it now.'))
  }
  function uploadSupport(form) {
    if(!session())return
    const title=form.elements.title.value.trim(), en=form.elements.en.value.trim()
    const file=form.elements.file.files[0]
    if(!title || [title,en].some(value=>value.length>120||unsafe.test(value))){
      fail(t('اختر عنوانًا صالحًا لا يتجاوز 120 حرفًا.','Enter a valid title of up to 120 characters.'))
      return
    }
    if(!file || !/\.(pdf|docx|xlsx|csv)$/i.test(file.name)){
      fail(t('اختر ملفًا بصيغة PDF أو DOCX أو XLSX أو CSV.','Choose a PDF, DOCX, XLSX or CSV file.'))
      return
    }
    if(!file.size || file.size>20*mib){
      fail(t('اختر ملفًا غير فارغ لا يتجاوز 20 ميغابايت.','Choose a nonempty file up to 20 MB.'))
      return
    }
    startTransfer(form,api.uploadSupport,{code:sessionCode,title,en,file},
      t('حُفظ الملف كمسوّدة خاصة في الدرس.','File saved as a private draft for this session.'))
  }
  function startTransfer(form,send,params,message) {
    const panel=form.querySelector('.admin-transfer'), meter=panel.querySelector('progress'), info=panel.querySelector('span')
    const abort=panel.querySelector('button')
    panel.hidden=false
    abort.disabled=false
    const controller=new AbortController()
    uploadController=controller
    const onProgress=percent=>{
      if(!active || controller!==uploadController || controller.signal.aborted) return
      meter.value=Math.max(0,Math.min(100,Number(percent)||0))
      const checking=meter.value>=100
      abort.disabled=checking
      info.textContent=checking?t('جارٍ التحقق من الملف…','Checking file…'):
        t('جارٍ الرفع ','Uploading ')+Math.floor(meter.value)+'%'
    }
    onProgress(0)
    panel.scrollIntoView({block:'nearest'})
    save(()=>send({...params,version:state.version,signal:controller.signal,onProgress}),()=>{
      if(params.itemId) undo.length=0
    },message)
    abort.focus()
  }
  async function manageSupport(action,id){
    const file=sessionFiles().find(f=>f.id===id)
    if(!file || !session())return
    if(action==='downloadSupport'){
      setBusy(true)
      try {await api.downloadSupport(file,true)}
      catch(error){if(active)fail(error.message||t('تعذّر تنزيل الملف.','Download failed.'),true)}
      finally{if(active){setBusy(false);focusControl()}}
      return
    }
    const [heading,detail,message]={
      publishSupport:[t('نشر في الدرس','Publish in session'),
        t('سيظهر الملف في هذا الدرس فقط. تبقى صلاحيات الوصول إلى الدورة كما هي.','This file will appear only in this session. Course access stays the same.'),
        t('نُشر الملف في الدرس.','File published in the session.')],
      unpublishSupport:[t('إلغاء النشر','Unpublish'),
        t('سيعود الملف إلى المسوّدات. تظلّ روابط التنزيل السابقة صالحة حتى تنتهي مدتها.','This file will return to drafts. Existing download links may work until they expire.'),
        t('عاد الملف إلى المسوّدات.','File returned to drafts.')],
      discardSupport:[t('حذف المسوّدة','Discard draft'),
        t('سيُحذف هذا الملف نهائيًا. لا يمكن التراجع عن الحذف.','This draft will be permanently deleted. You cannot undo this action.'),
        t('حُذفت المسوّدة.','Draft discarded.')]
    }[action]
    confirmAction(heading,
      `<strong><bdi dir="ltr">${esc(file.code)}</bdi> · <bdi dir="auto">${esc(t(file.title,file.en||file.title))}</bdi></strong><br>${detail}`,
      ()=>save(()=>api.request(action,{id:file.id,code:file.code,version:state.version}),()=>{},message),
      action==='discardSupport')
  }
  function release(action) {
    const item=editingItem
    const {draft,live}=asset(item)
    const rev=action==='unpublish'?live:draft
    if(!rev || (action==='unpublish' && draft)) return
    const [title,detail,done]={
      publish:[t('نشر الملف','Publish file'),
        (live?t('ستحل هذه المسوّدة محل النسخة المنشورة وسيُحذف الملف السابق.','This draft will replace the published file and the previous file will be deleted.'):
          t('سيظهر هذا الملف للمتعلمين. تبقى المسوّدات الأخرى خاصة.','Learners will see this file. Other drafts will remain private.'))+
          ' '+t('سيظهر أيضًا اسم الوحدة الحالي وترتيب الدروس المنشورة فيها.','The current module name and order of its published lessons will also be visible.'),
        t('تم نشر الملف.','File published.')],
      unpublish:[t('إلغاء النشر','Unpublish'),
        t('سيختفي الملف من الكورس ويعود إلى المسوّدات. قد تظل روابط العرض السابقة صالحة حتى تنتهي مدتها.',
          'This file will return to drafts and disappear from the course. Existing viewing links may still work until they expire.'),
        t('عاد الملف إلى المسوّدات.','File returned to drafts.')],
      discard:[t('حذف المسوّدة','Discard draft'),
        t('لا يمكنك التراجع عن حذف المسوّدة. لن تتأثر النسخة المنشورة.','You cannot undo this action. Any published version will remain available.'),
        t('تم حذف المسوّدة.','Draft discarded.')]
    }[action]
    confirmAction(title,'<strong><bdi>'+esc(rev.title)+'</bdi></strong><br>'+detail,()=>{
      save(()=>api.request(action,{version:state.version,itemId:item.id,revisionId:rev.id}),()=>{
        undo.length=0
      },done)
    },action!=='publish')
  }
  async function preview(draft) {
    const item=editingItem
    const rev=asset(item)[draft?'draft':'live']
    if(!rev) return
    close()
    try {
      await api.media({itemId:item.id,revisionId:rev.id,draft})
    } catch(error) {
      if(active) fail(error.message || t('تعذّرت المعاينة.','Unable to preview.'),true)
    }
  }
  function exportOutline() {
    const url=URL.createObjectURL(new Blob([JSON.stringify(state.outline,null,2)],{type:'application/json'}))
    const anchor=document.createElement('a')
    anchor.href=url
    anchor.download='CPHQ-outline.json'
    anchor.click()
    setTimeout(()=>URL.revokeObjectURL(url),10000)
  }
  function click(e) {
    const b=e.target.closest('button[data-action]')
    if(!b || b.disabled || !active) return
    const {action,id}=b.dataset
    if(pending) {
      if(action==='cancelUpload' && uploadController) {
        b.disabled=true
        uploadController.abort()
      }
      return
    }
    if(!dialog.open) {
      trigger=b
      focusSlot=action==='slot'?id:null
    }
    switch(action) {
      case 'addSupport': addSupport(); break
      case 'downloadSupport': case 'publishSupport': case 'unpublishSupport': case 'discardSupport':
        void manageSupport(action,id);break
      case 'module': selected=id; render(); focusControl(true); break
      case 'export': exportOutline(); break
      case 'newModule': editModule(true); break
      case 'editModule': editModule(false); break
      case 'copyModule': update({type:'duplicateModule'}); break
      case 'moduleUp': case 'moduleDown': update({type:'moveModule',by:action==='moduleUp'?-1:1}); break
      case 'deleteModule':
        if(!mod().items.some(occupied)) confirmAction(t('حذف الوحدة','Remove module'),
          t('ستُحذف الوحدة وجميع خاناتها وعناوينها من الخطة.','The module, its slots and all their planned titles will be removed.'),
          ()=>update({type:'removeModule'}),true)
        break
      case 'newItem':
        show(t('إضافة خانة','Add slot'),'<div class="options">'+
          kinds.map(k=>button('insert',typeIcon(k)+kindName(k)+(k==='reading'?' <bdi>PDF</bdi>':''),'option',k)).join('')+'</div>')
        break
      case 'insert': update({type:'addItem',kind:id}); break
      case 'slot': slot(mod().items.find(i=>i.id===id)); break
      case 'slotUp': case 'slotDown': update({type:'moveItem',iid:editingItem.id,by:action==='slotUp'?-1:1}); break
      case 'deleteItem':
        if(!occupied(editingItem)) confirmAction(t('حذف الخانة','Remove slot'),
          t('ستُحذف الخانة وعنوانها من الخطة.','This slot and its planned title will be removed.'),
          ()=>update({type:'removeItem',iid:editingItem.id}),true)
        break
      case 'undo': if(undo.length) update({type:'undo'}); break
      case 'previewDraft': case 'previewLive': preview(action==='previewDraft'); break
      case 'discard': case 'publish': case 'unpublish': release(action); break
      case 'confirm': onConfirm?.(); break
      case 'close': close(); break
      case 'reload': close(); api.reload(); break
    }
  }
  function submit(e) {
    e.preventDefault()
    if(pending || !active) return
    const form=e.target
    if(form.id==='module-form') {
      update({type:form.dataset.add==='true'?'addModule':'renameModule',title:form.elements.title.value.trim()})
    } else if(form.id==='plan-form') {
      const title=form.elements.title.value.trim()
      if(title.length>120 || unsafe.test(title)) {
        fail(t('أدخل عنوانًا صالحًا لا يتجاوز 120 حرفًا.','Enter a valid title of up to 120 characters.'))
        return
      }
      if(title===(editingItem.title || '')) return close()
      update({type:'renameItem',iid:editingItem.id,title})
    } else if(form.id==='upload-form') upload(form)
    else if(form.id==='resource-form') uploadSupport(form)
  }
  function dismiss(e) {
    e.preventDefault()
    if(!pending) close()
  }
  render()
  if(directResources)root.querySelector('#session-resources')?.scrollIntoView({block:'start'})
  root.addEventListener('click',click)
  root.addEventListener('change',changeSession)
  dialog.addEventListener('click',click)
  dialog.addEventListener('submit',submit)
  dialog.addEventListener('cancel',dismiss)
  return ()=>{
    active=false
    uploadController?.abort()
    if(pending) api.busy(false)
    root.removeEventListener('click',click)
    root.removeEventListener('change',changeSession)
    root.removeAttribute('aria-busy')
    dialog.close()
    dialog.remove()
    undo.length=0
  }
}
