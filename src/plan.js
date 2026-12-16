export function day(date = new Date()) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 10)
}

export function task(title, due) {
  const date = new Date(due)
  if (!title.trim() || title.trim().length > 80) throw Error('Введите название до 80 символов')
  if (!Number.isFinite(+date) || date.toISOString().slice(0, 10) !== due)
    throw Error('Проверьте дату сдачи')
  return { title: title.trim(), due, done: false }
}

export function remaining(due, today = day()) {
  return (Date.parse(due) - Date.parse(today)) / 86400000
}

export function ordered(items) {
  return [...items].sort((a, b) => Number(a.done) - Number(b.done) || a.due.localeCompare(b.due))
}

export function progress(items) {
  return items.length ? Math.round(100 * items.filter(t => t.done).length / items.length) : 0
}
