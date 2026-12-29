// Practice stays in this learner view. Question text and feedback are fetched only on demand.
export function mountPractice(root, { t, escape, request: send, call = ({ action, ...params }) => send(action, params) }, initialSet) {
  const sets = {
    hqp: { title: t('أسئلة تدريبية', 'Practice questions'), count: t('٢٠ سؤالًا', '20 questions') },
    a1: { title: t('حوار مع القيادة', 'Leadership conversations'), count: t('٥ مواقف', '5 scenarios') }
  }
  const letters = 'ABCD'
  const label = t('تدريبات الدرس', 'Lesson practice')
  const e = value => escape(String(value ?? ''))
  const host = document.createElement('section')
  host.className = 'tx-study'
  host.setAttribute('aria-label', label)
  root.append(host)

  let selected = Object.hasOwn(sets,initialSet) ? initialSet : ''
  const standalone = !!selected
  let language = t('ar', 'en')
  let revision = 0
  let disposed = false
  let pending = false
  let error = ''

  function action(cmd, text, opts = '') {
    return `<button type="button" data-study="${cmd}" ${opts}>${text}</button>`
  }
  function menu() {
    if (standalone) return ''
    const rows = Object.entries(sets).map(([key, group]) => {
      const progress = group.records?.length
        ? `<bdi dir="ltr">${group.records.length} / ${group.items.length}</bdi>`
        : group.count
      return action(key, `<span>${group.title}</span><small>${progress}</small>`,
        `aria-expanded="${key === selected}"`)
    })
    return `<h2>${label}</h2><div class="tx-study-sets">${rows.join('')}</div>`
  }
  function result(record) {
    const { choice, correct_index: answer, lesson, rationales, term } = record
    const correct = choice === answer
    const review = rationales.map((pair, i) =>
      `<p dir="rtl" lang="ar"><bdi dir="ltr">${letters[i]}</bdi> ${e(pair[0])}</p>`).join('')
    return `<section class="tx-study-result" tabindex="-1">
      <h4>${correct ? t('إجابة صحيحة', 'Correct') : t('الإجابة الصحيحة', 'Correct answer')} · <bdi>${letters[answer]}</bdi></h4>
      <p dir="rtl" lang="ar">${e(rationales[answer][0])}</p>
      ${term?.length ? `<strong dir="auto">${e(term[t(1, 0)] ?? term[0])}</strong>` : ''}
      ${lesson?.[0] ? `<p dir="rtl" lang="ar">${e(lesson[0])}</p>` : ''}
      <details><summary>${t('شرح الخيارات الأربعة', 'All answer explanations (Arabic)')}</summary>${review}</details>
    </section>`
  }
  function summary(group) {
    const total = group.items.length
    const score = group.records.filter(r => r.choice === r.correct_index).length
    const rows = group.records.map((record, i) => {
      const correct = record.choice === record.correct_index
      return action('review', `${i + 1} <span aria-hidden="true">${correct ? '✓' : '×'}</span>`,
        `data-index="${i}" class="${correct ? 'tx-study-right' : 'tx-study-wrong'}"
        aria-label="${t('مراجعة السؤال', 'Review question')} ${i + 1}، ${correct ? t('صحيح', 'correct') : t('غير صحيح', 'incorrect')}"`)
    })
    return `<h3 tabindex="-1">${group.title}</h3>
      <p>${t('عدد الإجابات الصحيحة', 'Correct answers')} <strong><bdi dir="ltr">${score} / ${total}</bdi></strong></p>
      <p>${t('اختر رقمًا لمراجعة إجابتك والشرح.', 'Choose a number to review your answer and the explanation.')}</p>
      <div class="tx-study-review">${rows.join('')}</div>
      <div class="tx-study-actions">${action('reset', t('محاولة جديدة', 'Try again'), 'class="tx-study-primary"')}</div>`
  }
  function question(group) {
    const { index, items, records } = group
    const q = items[index]
    const record = records[index]
    const arabic = language === 'ar'
    const pair = value => e(value?.[arabic ? 1 : 0] || value?.[0])
    const stem = arabic ? q.ar || q.stem : q.stem
    const last = index === items.length - 1
    const disabled = pending ? ' disabled' : ''
    const choices = q.choices.map((choice, i) => {
      const chosen = (record?.choice ?? group.pick) === i
      const right = record?.correct_index === i
      const css = right ? 'tx-study-right' : record && chosen ? 'tx-study-wrong' : ''
      const mark = right ? t('الإجابة الصحيحة', 'Correct answer') : record && chosen ? t('إجابتك', 'Your answer') : ''
      return `<label class="${css}">
        <input type="radio" name="tx-study-answer" value="${i}" ${chosen ? 'checked' : ''}${record ? ' disabled' : disabled}>
        <span><bdi dir="ltr">${letters[i]}</bdi> ${pair(choice)}
          ${mark ? `<small lang="${t('ar','en')}" dir="auto">${mark}</small>` : ''}
        </span></label>`
    })
    const confirm = action('check', pending ? t('جارٍ التحقق…', 'Checking…') : t('تحقّق من الإجابة', 'Check answer'),
      'class="tx-study-primary"' + (pending || group.pick == null ? ' disabled' : ''))
    const next = action('next', last ? t('عرض النتيجة', 'See results') : t('التالي', 'Next'), 'class="tx-study-primary"')
    return `<div class="tx-study-top">
      <h3 tabindex="-1">${selected === 'a1' ? t('الموقف', 'Scenario') : t('السؤال', 'Question')}
        <bdi dir="ltr">${index + 1} / ${items.length}</bdi></h3>
      ${action('language', arabic ? 'English' : 'العربية', `lang="${arabic ? 'en' : 'ar'}"${disabled}`)}
    </div>
    <progress value="${records.length}" max="${items.length}" aria-label="${t('عدد الإجابات', 'Questions answered')}"></progress>
    <div dir="${arabic ? 'rtl' : 'ltr'}" lang="${language}">
      ${stem ? `<p>${e(stem)}</p>` : ''}
      ${q.leader ? `<strong class="tx-study-leader">${pair(q.leader)}</strong>` : ''}
      <fieldset><legend>${pair(q.ask || q.task)}</legend>${choices.join('')}</fieldset>
    </div>
    ${record ? result(record) : ''}
    ${error ? `<p class="tx-study-warning" role="alert">${error}</p>` : ''}
    <div class="tx-study-actions">
      ${index ? action('back', t('السابق', 'Previous'), disabled) : ''}
      ${records.length === items.length && !last ? action('finish', t('النتيجة', 'Results')) : ''}
      ${record ? next : confirm}
    </div>`
  }
  function render(focus) {
    if (disposed) return
    const group = sets[selected]
    let contents = ''
    if (group) {
      if (group.items) contents = group.finished ? summary(group) : question(group)
      else if (error) contents = `<p role="alert" tabindex="-1">${error}</p>${action('retry',t('أعد المحاولة','Try again'))}`
      else contents = `<p role="status">${t('جارٍ تحميل التدريب…', 'Loading practice…')}</p>`
    }
    host.innerHTML = menu() + (contents ? `<div class="tx-study-body">${contents}</div>` : '')
    const target = focus && host.querySelector(focus)
    if (target) {
      target.focus({ preventScroll: true })
      target.scrollIntoView({ block: 'nearest' })
    }
  }

  async function request(group, checking) {
    const generation = ++revision
    error = ''
    pending = true
    render()
    let focus
    try {
      const choice = group.pick
      const response = await call(checking
        ? { action: 'explain', id: group.items[group.index].id, choice }
        : { action: 'practice', set: selected })
      if (disposed || generation !== revision) return
      if (checking) {
        if (![0,1,2,3].includes(response?.correct_index) || response.rationales?.length !== 4 ||
          !response.rationales.every(pair => typeof pair?.[0] === 'string')) throw new Error()
        group.records[group.index] = { ...response, choice }
        group.pick = null
        focus = '.tx-study-result'
      } else {
        const items = response?.questions
        if (!Array.isArray(items) || !items.length || !items.every(q => q?.id && Array.isArray(q.choices) &&
          q.choices.length === 4 && (q.task || q.ask))) throw new Error()
        Object.assign(group, { items, records: [], index: 0, pick: null, finished: false })
        focus = standalone ? null : 'h3'
      }
    } catch {
      if (disposed || generation !== revision) return
      error = checking ? t('تعذّر التحقق من إجابتك. حاول مجددًا.', 'Could not check your answer. Please try again.')
        : t('تعذّر تحميل التدريب. تأكّد من تسجيل الدخول.', 'Could not load practice. Check that you are signed in.')
      focus = checking ? '[data-study="check"]' : '[data-study="retry"]'
    }
    pending = false
    render(focus)
  }
  function change(event) {
    const group = sets[selected]
    if (!group?.items || pending || group.records[group.index] || event.target.name !== 'tx-study-answer') return
    group.pick = Number(event.target.value)
    host.querySelector('[data-study="check"]').disabled = false
  }
  function click(event) {
    const button = event.target.closest('button[data-study]')
    if (!button || button.disabled || disposed) return
    const cmd = button.dataset.study
    if (cmd === 'hqp' || cmd === 'a1') {
      revision++
      pending = false
      error = ''
      selected = selected === cmd ? '' : cmd
      if (selected && !sets[selected].items) return void request(sets[selected], false)
      return render(selected ? 'h3' : `[data-study="${cmd}"]`)
    }
    const group = sets[selected]
    if (!group || pending) return
    error = ''
    if (cmd === 'retry') return void request(group, false)
    if (cmd === 'check' && group.pick != null && !group.records[group.index]) return void request(group, true)
    if (cmd === 'language') {
      language = language === 'ar' ? 'en' : 'ar'
      return render('[data-study="language"]')
    }
    if (cmd === 'back' && group.index > 0) group.index--
    if (cmd === 'next' && group.records[group.index]) {
      if (group.index + 1 === group.items.length) group.finished = true
      else group.index++
    }
    if (cmd === 'finish') group.finished = true
    if (cmd === 'review') {
      group.finished = false
      group.index = Number(button.dataset.index)
    }
    if (cmd === 'reset') Object.assign(group, { index: 0, records: [], finished: false })
    group.pick = null
    render('h3')
  }

  host.addEventListener('click', click)
  host.addEventListener('change', change)
  if (standalone) void request(sets[selected],false)
  else render()
  return () => {
    disposed = true
    revision++
    host.removeEventListener('click', click)
    host.removeEventListener('change', change)
    host.remove()
  }
}
