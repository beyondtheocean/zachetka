import { day, task, remaining, ordered, progress } from './plan.js'

const get = selector => document.querySelector(selector)
const form = get('form')
const tabs = [...document.querySelectorAll('nav button')]
const key = 'zachetka.v1'
const format = date => date.toLocaleDateString('ru', { day:'numeric', month:'long', year:'numeric' })
let filter = 0
let items = []
try {
  const saved = localStorage.getItem(key)
  items = saved ? JSON.parse(saved) : ['Практика по Git', 'Защита проекта', 'Конспект лекций'].map((title, i) => {
    const d = new Date()
    d.setDate(d.getDate() + [0,4,-2][i])
    return { ...task(title, day(d)), done: i === 2 }
  })
} catch { get('p').textContent = 'Не удалось прочитать данные браузера' }

function save() {
  try { localStorage.setItem(key, JSON.stringify(items)) }
  catch { get('p').textContent = 'Не удалось сохранить изменения' }
  render()
}

function render() {
  get('header time').textContent = format(new Date())
  get('#summary').textContent = 'Сдано работ: ' + items.filter(t => t.done).length + ' из ' + items.length
  const percent = progress(items) + '%'
  get('#ring').textContent = percent
  get('#ring').style.setProperty('--percent', percent)
  tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', i === filter))
  const list = get('ul')
  list.replaceChildren()
  for (const t of ordered(items)) {
    if (filter && t.done !== (filter === 2)) continue
    const row = get('template').content.firstElementChild.cloneNode(true)
    const box = row.querySelector('input')
    box.checked = t.done
    box.setAttribute('aria-label', 'Сдано: ' + t.title)
    box.onchange = () => { t.done = box.checked; save() }
    row.querySelector('strong').textContent = t.title
    row.querySelector('time').textContent = format(new Date(t.due + 'T12:00:00'))
    const days = remaining(t.due)
    row.className = t.done ? 'done' : days <= 0 ? 'urgent' : ''
    row.querySelector('span').textContent = t.done ? 'Сдано' : days < 0 ? 'Просрочено' : days === 0 ? 'Сегодня' : 'Через ' + days + ' дн.'
    row.querySelector('button').onclick = () => {
      items = items.filter(item => item !== t)
      save()
    }
    list.append(row)
  }
  if (!list.children.length) list.textContent = 'Здесь пока нет работ'
}

form.elements.due.value = day()
form.onsubmit = event => {
  event.preventDefault()
  get('p').textContent = ''
  try { items.push(task(form.elements.title.value, form.elements.due.value)) }
  catch (error) { get('p').textContent = error.message; return }
  form.elements.title.value = ''
  filter = 0
  save()
}
tabs.forEach((tab, i) => tab.onclick = () => { filter = i; render() })
window.addEventListener('focus', render)
render()
