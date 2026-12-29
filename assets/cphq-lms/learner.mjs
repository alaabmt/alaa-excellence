import {mountPractice} from './practice.mjs?v=owner3'
import {mountMaterials} from './materials.mjs?v=owner3'
// This view consumes the server's published projection only. Never pass an editor snapshot.
export function mount(root, state, api) {
  const { t, icon, escape } = api
  const modules = state.modules.map(({ title, items }) => ({
    title,
    items: items.filter(item => item.revisionId && (item.kind === 'video' || item.kind === 'reading'))
  })).filter(module => module.items.length)
  const videos = modules.reduce((sum, m) => sum + m.items.filter(i => i.kind === 'video').length, 0)
  const readings = modules.reduce((sum, m) => sum + m.items.length, 0) - videos
  const filters = {
    all: t('الكل', 'All'),
    video: t('الفيديوهات', 'Videos'),
    reading: t('القراءات', 'Readings')
  }
  const refresh = `<button type="button" class="course-refresh" data-refresh>
    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20 5v6h-6M20 11a8 8 0 1 0-1.3 5.4"/>
    </svg>${t('تحديث القائمة', 'Refresh list')}</button>`
  let selected = 0
  let filter = 'all'
  let opening = false
  let disposed = false

  const name = index => modules[index].title?.trim()
    ? `<bdi>${escape(modules[index].title)}</bdi>`
    : `${t('الوحدة', 'Module')} <bdi>${index + 1}</bdi>`

  function hero() {
    const stats = [
      ['modules', t('الوحدات', 'Modules'), modules.length],
      ['video', filters.video, videos],
      ['reading', filters.reading, readings]
    ].filter(([, , count]) => count)
    return `<section class="hero" aria-labelledby="course-title">
      <div><div class="course-kind">${t('مساحة التعلّم', 'My learning')}</div>
      <div class="heading"><h1 dir="ltr" id="course-title">CPHQ</h1></div>
      ${stats.length ? `<div class="stats">${stats.map(([key, label, count]) =>
        `<span>${icon(key)}${label} <bdi>${count}</bdi></span>`).join('')}</div>` : ''}
      </div><img class="books" src="/assets/cphq-lms/books.svg" alt="">
    </section>`
  }

  function navigation() {
    return `<aside class="panel" aria-labelledby="course-units">
      <h2 id="course-units">${t('وحدات الكورس', 'Course modules')}</h2>
      <div class="module-list">${modules.map((module, index) =>
        `<button type="button" class="module" data-unit="${index}" aria-current="${selected === index}">
          <span class="number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
          <span class="module-name">${name(index)}</span>
        </button>`).join('')}</div>
    </aside>`
  }

  function fileDetails(item) {
    const format = item.kind === 'reading' ? 'PDF' : item.mime === 'video/mp4' ? 'MP4' : 'WebM'
    if (!Number.isSafeInteger(item.size) || item.size <= 0) return format
    const big = item.size >= 1024 * 1024
    const size = big ? (item.size / 1024 / 1024).toFixed(1) : Math.ceil(item.size / 1024)
    return `<bdi dir="ltr">${format} · ${size} ${big ? 'MB' : 'KB'}</bdi>`
  }

  function list() {
    const rows = modules[selected].items.map((item, i) => {
      if (filter !== 'all' && filter !== item.kind) return ''
      const video = item.kind === 'video'
      return `<li><button type="button" class="row" data-resource="${i}" aria-haspopup="dialog">
        <span class="type ${item.kind}">${icon(item.kind)}</span>
        <span class="resource-name"><bdi>${escape(item.title)}</bdi><small>${fileDetails(item)}</small></span>
        <span class="resource-action">${video ? t('مشاهدة', 'Watch') : t('قراءة', 'Read')}</span>
      </button></li>`
    })
    return `<ol class="items" aria-labelledby="current-unit">${rows.join('')}</ol>`
  }

  function panel() {
    const bothTypes = new Set(modules[selected].items.map(item => item.kind)).size > 1
    return `<h2 id="current-unit" tabindex="-1">${name(selected)}</h2>
      ${bothTypes ? `<div class="resource-filters" role="group" aria-label="${t('نوع المادة', 'Filter by type')}">
      ${Object.entries(filters).map(([k, label]) =>
        `<button type="button" data-filter="${k}" aria-pressed="${filter === k}">${label}</button>`).join('')}</div>` : ''}
      <div class="resource-list" aria-live="polite">${list()}</div>
      ${selected+1 < modules.length ? `<button type="button" class="next-group" data-next-unit="${selected+1}">${t('التالي','Next')} · ${name(selected+1)}</button>` : ''}`
  }

  function course() {
    if (!modules.length) {
      return `<section class="panel blank course-empty">
        <div class="empty-art">${icon('book')}</div>
        <h2>${t('لم تُنشر دروس بعد', 'No lessons published yet')}</h2>
        <p>${t('ستجد هنا الفيديوهات وملفات القراءة فور نشرها.', 'Videos and readings will appear here as they are published.')}</p>
        ${refresh}</section>`
    }
    return `<div class="course-tools"><nav aria-label="${t('انتقل إلى','Jump to')}">
        <a href="#lesson-practice">${t('التدريب والحوار','Practice and dialogue')}</a>
        <a href="#course-files" data-files>${t('المرفقات','Attachments')}</a>
      </nav>${refresh}</div>
      <div class="student ${modules.length === 1 ? 'single-unit' : ''}">
        ${modules.length > 1 ? navigation() : ''}
        <section class="panel learner-panel" aria-labelledby="current-unit">${panel()}</section>
      </div>`
  }

  async function click(event) {
    const b = event.target.closest('button')
    if (!b || !root.contains(b) || disposed || opening) return
    if (b.hasAttribute('data-refresh')) return api.reload()
    if (b.hasAttribute('data-next-unit')) {
      const next = root.querySelector('[data-unit="'+b.dataset.nextUnit+'"]')
      next?.click()
      root.querySelector('#current-unit')?.scrollIntoView({block:'start'})
      return
    }
    if (b.hasAttribute('data-unit')) {
      selected = Number(b.dataset.unit)
      filter = 'all'
      for (const button of root.querySelectorAll('[data-unit]')) {
        button.setAttribute('aria-current', String(b === button))
      }
      root.querySelector('.learner-panel').innerHTML = panel()
      root.querySelector('#current-unit').focus({ preventScroll: true })
      return
    }
    if (b.hasAttribute('data-filter')) {
      filter = b.dataset.filter
      for (const button of root.querySelectorAll('[data-filter]')) {
        button.setAttribute('aria-pressed', String(b === button))
      }
      root.querySelector('.resource-list').innerHTML = list()
      return
    }
    if (!b.hasAttribute('data-resource')) return
    const item = modules[selected].items[Number(b.dataset.resource)]
    if (!item) return
    opening = true
    b.setAttribute('aria-busy', 'true')
    try {
      await api.media({ itemId: item.id, revisionId: item.revisionId, draft: false })
    } catch (error) {
      if (!disposed) api.notify(error.message || t('تعذّر فتح الملف. حدّث القائمة وحاول مجددًا.', 'Unable to open this file. Refresh the list and try again.'))
    } finally {
      b.removeAttribute('aria-busy')
      opening = false
    }
  }

  root.innerHTML = `<div class="course-learner">${hero()}${course()}</div>`
  const parent = root.querySelector('.course-learner')
  const stopPractice = modules.length && mountPractice(parent, api)
  const stopFiles = modules.length && mountMaterials(parent, api)
  if (modules.length) {
    parent.querySelector('.tx-study').id='lesson-practice'
    parent.querySelector('[data-files]').onclick=()=>{parent.querySelector('#course-files').open=true}
  }
  root.addEventListener('click', click)
  return () => {
    disposed = true
    if(modules.length){ stopPractice(); stopFiles() }
    root.removeEventListener('click', click)
  }
}
