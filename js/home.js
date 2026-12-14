// 首页：顶部轮播 + 本周推荐
import { WORKS, SPOTLIGHT } from './data.js'
import { escapeHtml, openWork } from './site.js'

const heroImg = document.getElementById('heroImg')
const heroName = document.getElementById('heroName')
const heroText = document.getElementById('heroText')
const heroWork = document.getElementById('heroWork')
const heroThumbs = document.getElementById('heroThumbs')
let hi = 0
let heroTimer = null

SPOTLIGHT.forEach((item, idx) => {
  const b = document.createElement('button')
  b.type = 'button'
  b.setAttribute('aria-label', item.name)
  b.innerHTML = `<img src="${item.pic}" alt="${item.name}" loading="lazy">`
  b.addEventListener('click', () => { showHero(idx); restartHero() })
  heroThumbs.appendChild(b)
})

function showHero(idx) {
  hi = idx
  const item = SPOTLIGHT[idx]
  heroImg.src = item.pic
  heroImg.alt = item.name
  heroName.textContent = item.name
  heroText.textContent = item.text
  heroWork.textContent = item.work
  heroThumbs.querySelectorAll('button').forEach((b, i) => b.classList.toggle('is-active', i === idx))
}

function nextHero() { showHero((hi + 1) % SPOTLIGHT.length) }
function restartHero() {
  clearInterval(heroTimer)
  heroTimer = setInterval(nextHero, 3500)
}
const hero = document.querySelector('.hero')
hero.addEventListener('mouseenter', () => clearInterval(heroTimer))
hero.addEventListener('mouseleave', restartHero)
heroImg.addEventListener('click', () => openWork(WORKS[hi]))
showHero(0)
restartHero()

// ---- 本周推荐 ----
const workTabs = document.getElementById('workTabs')
const workCards = document.getElementById('workCards')
let current = 0

WORKS.forEach((w, idx) => {
  const b = document.createElement('button')
  b.type = 'button'
  b.textContent = w.title
  b.addEventListener('click', () => { current = idx; renderWork() })
  workTabs.appendChild(b)
})

function renderWork() {
  workTabs.querySelectorAll('button').forEach((b, i) => b.classList.toggle('is-active', i === current))
  const w = WORKS[current]
  workCards.innerHTML = w.chars.map(c => `
    <button class="card" type="button" data-char="${escapeHtml(c.name)}">
      <div class="thumb">
        <img src="${escapeHtml(c.pic)}" alt="${escapeHtml(c.name)}" loading="lazy">
        <span class="quote">${escapeHtml(c.text)}</span>
      </div>
      <div class="body">
        <h2>${escapeHtml(c.name)}</h2>
        <p>${escapeHtml(w.title)}</p>
        <div class="meta">${w.year} · ${escapeHtml(w.company)}</div>
      </div>
    </button>
  `).join('')
  workCards.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => openWork(w))
  })
}

document.getElementById('randomBtn').addEventListener('click', () => {
  const idx = Math.floor(Math.random() * WORKS.length)
  current = idx
  renderWork()
  openWork(WORKS[idx])
})

renderWork()
