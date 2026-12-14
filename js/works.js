// 作品库：搜索、会社筛选、排序
import { WORKS } from './data.js'
import { escapeHtml, openWork } from './site.js'

const chipsEl = document.getElementById('chips')
const grid = document.getElementById('workGrid')
const emptyNote = document.getElementById('emptyNote')
const searchInput = document.getElementById('searchInput')
const sortSelect = document.getElementById('sortSelect')
const companies = ['全部', ...new Set(WORKS.map(w => w.company))]
let company = '全部'

companies.forEach(c => {
  const b = document.createElement('button')
  b.type = 'button'
  b.className = 'chip' + (c === '全部' ? ' is-active' : '')
  b.textContent = c === '全部' ? `全部（${WORKS.length}）` : c
  b.addEventListener('click', () => {
    company = c
    chipsEl.querySelectorAll('.chip').forEach(x => x.classList.toggle('is-active', x === b))
    render()
  })
  chipsEl.appendChild(b)
})

function matches(w, q) {
  if (!q) return true
  const hay = [w.title, w.en, w.company, String(w.year), ...w.tags, ...w.chars.map(c => c.name + ' ' + c.text)].join(' ').toLowerCase()
  return hay.includes(q)
}

function render() {
  const q = (searchInput.value || '').trim().toLowerCase()
  let list = WORKS.filter(w => (company === '全部' || w.company === company) && matches(w, q))
  const mode = sortSelect.value
  if (mode === 'new') list = [...list].sort((a, b) => b.year - a.year)
  if (mode === 'old') list = [...list].sort((a, b) => a.year - b.year)
  if (mode === 'name') list = [...list].sort((a, b) => a.title.localeCompare(b.title, 'zh'))

  grid.innerHTML = list.map(w => {
    const first = (w.links || [])[0]
    return `
    <article class="card" role="button" tabindex="0" data-id="${w.id}">
      <div class="thumb">
        <img src="${escapeHtml(w.cover)}" alt="${escapeHtml(w.title)}" loading="lazy">
        <span class="quote">${escapeHtml(w.chars[0].text)}</span>
      </div>
      <div class="body">
        <h2>${escapeHtml(w.title)}${first ? `<a class="title-link" href="${escapeHtml(first.url)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(first.label)}">${escapeHtml(first.label)} ↗</a>` : ''}</h2>
        <p>${escapeHtml(w.desc)}</p>
        <div class="meta">${w.year} · ${escapeHtml(w.company)} · ${w.chars.length} 位角色</div>
      </div>
    </article>
  `}).join('')
  emptyNote.hidden = list.length > 0
  grid.querySelectorAll('.card').forEach(card => {
    const open = e => {
      if (e.target.closest('.title-link')) return
      const w = WORKS.find(x => x.id === card.dataset.id)
      if (w) openWork(w)
    }
    card.addEventListener('click', open)
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(e) }
    })
  })
}

searchInput.addEventListener('input', render)
sortSelect.addEventListener('change', render)
render()
