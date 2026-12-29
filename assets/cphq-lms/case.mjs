// Only a verified lesson response supplies the case. Build every node explicitly.
const tags = new Set(('figure button blockquote nav textarea a article dl table span p th section form label ' +
  'b caption td tr h3 dt figcaption tbody details i ol img thead small li bdi input dd h2 summary div').split(' '))
const attributes = new Set(('aria-pressed placeholder title autocomplete aria-hidden aria-label alt inputmode ' +
  'scope lang maxlength hidden aria-live role rows dir data-portal data-initial data-final data-solve data-copy').split(' '))
const token = s => /^[a-z0-9-]+$/.test(s)
const className = s => 'txsim-' + s
const digits = s => s.trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
  .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))

export function mountCase(root, data) {
  const doc = root.ownerDocument
  const host = doc.createElement('div')
  host.className = 'txsim'
  host.lang = 'ar'
  host.dir = 'rtl'
  const { base, ui, scenarios, labels } = data
  const name = key => 'txsim-' + key
  const by = key => host.querySelector('#' + name(key))
  const state = { step: 0, raw: '', answer: null, first: null, final: null,
    scenario: scenarios.find(x => x.n === data.defaultChoice) || scenarios[0], draft: '', revealed: false }

  function make(part) {
    if (typeof part === 'string') return doc.createTextNode(part)
    if (!Array.isArray(part) || !tags.has(part[0])) throw new Error('Unsupported case block')
    const [tag, attrs, ...children] = part
    const n = doc.createElement(tag)
    for (const [key, value] of Object.entries(attrs)) {
      if (typeof value !== 'string') continue
      if (key === 'class') n.className = value.split(/\s+/).filter(token).map(className).join(' ')
      else if ((key === 'id' || key === 'for') && token(value)) n.setAttribute(key, name(value))
      else if (key === 'type' && tag === 'button') n.type = value === 'submit' ? 'submit' : 'button'
      else if (key === 'href' && tag === 'a') {
        const url = new URL(value)
        if (url.origin !== 'https://cdn.nahq.org' || url.username || url.password) continue
        n.href = url.href
        n.target = '_blank'
        n.rel = 'noopener noreferrer'
      } else if (attributes.has(key)) n.setAttribute(key, value)
    }
    if (tag === 'img') {
      if (typeof data.illustration !== 'string' || !/^[A-Za-z0-9+/]+=*$/.test(data.illustration)) {
        n.hidden = true
      } else {
        n.width = 428
        n.height = 416
        n.src = 'data:image/webp;base64,' + data.illustration
      }
    }
    if (tag === 'form') n.setAttribute('novalidate', '')
    n.append(...children.map(make))
    return n
  }
  const fill = (node, items = []) => node.replaceChildren(...items.map(make))
  fill(host, data.shell)
  const trail = Array.from(by('trail').children)
  const stage = by('stage')
  const back = by('back')
  const forward = by('go')
  const status = value => { by('status').textContent = value || '' }
  const duration = doc.createElement('small')
  duration.textContent = ui.duration
  host.querySelector('.txsim-study-track')?.append(duration)
  stage.tabIndex = -1
  function mark(key, value) {
    for (const n of stage.querySelectorAll('[data-' + key + ']')) {
      n.setAttribute('aria-pressed', String(Number(n.dataset[key]) === value))
    }
  }
  function results() {
    if (state.final === null) return
    mark('final', state.final)
    fill(by('feedback'), state.scenario.assessment[state.first][state.final])
    if (state.revealed) fill(by('model'), state.scenario.conclusion)
  }
  function show(step, focus = true) {
    state.step = step
    const contents = step < 3 ? data.steps[step] : step === 3 ? data.update[state.first] : state.scenario.content
    fill(stage, contents)
    if (step === 1) {
      by('gap').value = state.raw
      if (state.answer !== null) fill(by('gap-answer'), data.gaps[state.answer])
    }
    if (step === 2 && state.first !== null) {
      mark('initial', state.first)
      by('pre').textContent = data.initialFeedback[state.first]
    }
    if (step === 3) {
      mark('portal', state.scenario.n)
      fill(by('impact'), state.scenario.impact)
    }
    if (step === 4) { by('draft').value = state.draft; results() }
    trail.forEach((n,i) => {
      n.className = i === step ? 'txsim-here' : i < step ? 'txsim-seen' : ''
      if (i === step) n.setAttribute('aria-current','step')
      else n.removeAttribute('aria-current')
    })
    status()
    back.hidden = step === 0
    const count = n => n.toLocaleString('ar-EG')
    by('count').textContent = count(step + 1) + ' ' + ui.progress + ' ' + count(labels.length)
    forward.textContent = step === 4 && state.revealed ? ui.revisit : labels[step]
    if (focus) {
      stage.focus({preventScroll:true})
      by('trail').scrollIntoView({block:'start'})
    }
  }
  function validate(solve = false) {
    const clean = digits(state.raw)
    if (!solve && (!/^\d{1,3}$/.test(clean) || Number(clean) > base.cases)) {
      status(clean ? ui.invalid : ui.missing)
      by('gap').focus()
      return
    }
    const gap = base.cancelled - base.target
    state.answer = solve ? 0 : Number(clean) === gap ? 1 : Number(clean) === 100 * gap / base.cases ? 2 : 3
    if (solve) {state.raw = ''; by('gap').value = ''}
    status()
    fill(by('gap-answer'), data.gaps[state.answer])
  }
  function next() {
    if (state.step === 1 && state.answer === null) return validate()
    if (state.step === 2 && state.first === null) return status(ui.nominate)
    if (state.step < 4) return show(state.step + 1)
    if (state.final === null) return status(ui.choose)
    if (state.revealed) return show(3)
    status()
    state.revealed = true
    results()
    forward.textContent = ui.revisit
    const model = by('model-title')
    model.tabIndex = -1
    model.focus({preventScroll:true})
    model.scrollIntoView({block:'start'})
  }
  function input({target}) {
    if (target.id === name('draft')) state.draft = target.value
    if (target.id === name('gap')) {
      state.raw = target.value
      state.answer = null
      by('gap-answer').replaceChildren()
      status()
    }
  }
  function submit(event) {
    event.preventDefault()
    if (event.target === by('gapform')) validate()
  }
  async function click(event) {
    const button = event.target.closest('button')
    if (!button || !host.contains(button)) return
    if (button === back) { if (state.step > 0) show(state.step - 1); return }
    if (button === forward) return next()
    const d = button.dataset
    if (d.solve !== undefined) return validate(true)
    if (d.copy !== undefined) {
      const box = by('copied')
      try {
        await navigator.clipboard.writeText(state.scenario.speech)
        box.textContent = ui.copied
      } catch { box.textContent = ui.manual }
      return
    }
    status()
    if (d.initial !== undefined) {
      const pick = Number(d.initial)
      if (state.first !== pick) {state.final = null; state.revealed = false}
      state.first = pick
      mark('initial', pick)
      by('pre').textContent = data.initialFeedback[pick]
    } else if (d.portal !== undefined) {
      const selected = scenarios.find(s => s.n === Number(d.portal))
      if (!selected) return
      if (selected !== state.scenario) {state.final = null; state.revealed = false}
      state.scenario = selected
      mark('portal', selected.n)
      fill(by('impact'), selected.impact)
    } else if (d.final !== undefined) {
      const pick = Number(d.final)
      if (state.final !== pick) {
        state.revealed = false
        by('model').replaceChildren()
        forward.textContent = labels[4]
      }
      state.final = pick
      results()
    }
  }
  show(0, false)
  host.addEventListener('input', input)
  host.addEventListener('submit', submit)
  host.addEventListener('click', click)
  root.replaceChildren(host)
  return () => {
    host.removeEventListener('input',input)
    host.removeEventListener('submit',submit)
    host.removeEventListener('click',click)
    host.remove()
  }
}
