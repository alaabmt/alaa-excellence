// Private planning metadata only. Files and published revisions are separate.
export const LIMIT = 50
export const MAX_ITEMS = 60
const kinds = ['video', 'reading', 'quiz']
const template = [...Array(6).fill('video'), 'reading', 'quiz']

function id(prefix) {
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16))
  return prefix + Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('')
}

const newItem = kind => ({ id: id('i'), kind })
const newModule = (title = '', layout = template) => ({
  id: id('m'), title, items: layout.map(newItem)
})

export function initial() {
  return { v: 1, modules: Array.from({ length: 7 }, () => newModule()) }
}

function record(value, keys) {
  return value !== null && typeof value === 'object' && !Array.isArray(value) &&
    Object.keys(value).length === keys.length && keys.every(k => Object.hasOwn(value, k))
}

function list(value, limit) {
  return Array.isArray(value) && value.length <= limit && Object.keys(value).length === value.length
}

function plainTitle(s, limit = 80) {
  return typeof s === 'string' && s.length <= limit &&
    !/[\u0000-\u001f\u007f-\u009f\u2028-\u202e\u2066-\u2069]/u.test(s)
}

// Validate the complete draft, including order and uniqueness.
export function valid(data) {
  if (!record(data, ['v', 'modules']) || data.v !== 1 || !list(data.modules, LIMIT)) return false
  const ids = new Set()
  function unique(key, prefix) {
    if (typeof key !== 'string' || key[0] !== prefix || !/^[mi][a-f0-9]{32}$/.test(key) || ids.has(key)) return false
    ids.add(key)
    return true
  }
  for (const mod of data.modules) {
    if (!record(mod, ['id', 'title', 'items']) || !unique(mod.id, 'm') ||
        !plainTitle(mod.title) || !list(mod.items, MAX_ITEMS)) return false
    let last = 0
    for (const item of mod.items) {
      const planned = record(item, ['id', 'kind', 'title']) &&
        plainTitle(item.title, 120) && item.title.trim().length > 0
      if ((!planned && !record(item, ['id', 'kind'])) || !unique(item.id, 'i')) return false
      const rank = kinds.indexOf(item.kind)
      if (rank < last) return false
      last = rank
    }
  }
  return true
}

function ensure(ok) {
  if (!ok) throw new Error('Invalid outline operation')
}

function move(array, index, by, withinGroup = false) {
  ensure(by === 1 || by === -1)
  const next = index + by
  ensure(next >= 0 && next < array.length)
  if (withinGroup) ensure(array[index].kind === array[next].kind)
  array.splice(next, 0, array.splice(index, 1)[0])
}

export function change(data, action) {
  ensure(valid(data) && action && typeof action.type === 'string')
  const { type, mid, title, kind, iid, by } = action
  const result = structuredClone(data)
  const modules = result.modules
  const index = modules.findIndex(mod => mod.id === mid)
  if (type !== 'addModule') ensure(index >= 0)
  const mod = modules[index]
  switch (type) {
    case 'addModule':
      ensure(modules.length < LIMIT && (title === undefined || plainTitle(title)))
      modules.push(newModule(title))
      break
    case 'renameModule':
      ensure(plainTitle(title))
      mod.title = title
      break
    case 'duplicateModule':
      ensure(modules.length < LIMIT)
      modules.splice(index + 1, 0, newModule('', mod.items.map(item => item.kind)))
      break
    case 'removeModule':
      modules.splice(index, 1)
      break
    case 'moveModule':
      move(modules, index, by)
      break
    case 'addItem': {
      const rank = kinds.indexOf(kind)
      ensure(rank >= 0 && mod.items.length < MAX_ITEMS)
      const next = mod.items.findIndex(item => kinds.indexOf(item.kind) > rank)
      mod.items.splice(next < 0 ? mod.items.length : next, 0, newItem(kind))
      break
    }
    case 'renameItem': {
      const item = mod.items.find(candidate => candidate.id === iid)
      ensure(item && plainTitle(title, 120))
      if (title.trim()) item.title = title.trim()
      else delete item.title
      break
    }
    case 'removeItem':
    case 'moveItem': {
      const slot = mod.items.findIndex(item => item.id === iid)
      ensure(slot >= 0)
      if (type === 'removeItem') mod.items.splice(slot, 1)
      else move(mod.items, slot, by, true)
      break
    }
    default:
      throw new Error('Unknown outline operation')
  }
  ensure(valid(result))
  return result
}

export function counts(data) {
  const totals = { video: 0, reading: 0, quiz: 0 }
  for (const mod of data.modules) {
    for (const item of mod.items) totals[item.kind]++
  }
  return totals
}
