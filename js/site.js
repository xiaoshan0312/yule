// 全站共用：收藏（localStorage）、作品详情弹窗、页脚年份等
const FAV_KEY = 'yule-favorites'

function getFavs() {
  try {
    return JSON.parse(localStorage.getItem(FAV_KEY) || '[]')
  } catch (e) {
    return []
  }
}

function saveFavs(list) {
  localStorage.setItem(FAV_KEY, JSON.stringify(list))
  renderFavorites()
}

function isFav(image) {
  return getFavs().some(f => f.image === image)
}

function toggleFav(item) {
  const favs = getFavs()
  const i = favs.findIndex(f => f.image === item.image)
  if (i >= 0) {
    favs.splice(i, 1)
  } else {
    favs.push(item)
  }
  saveFavs(favs)
  return i < 0
}

export function escapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function renderFavorites() {
  const favs = getFavs()
  document.querySelectorAll('.favorites-panel').forEach(panel => {
    const list = panel.querySelector('.favorites-list')
    const count = panel.querySelector('.favorites-count')
    if (count) count.textContent = favs.length + ' 部作品'
    if (!list) return
    if (favs.length === 0) {
      list.innerHTML = '<p class="empty-favorites">还没有收藏作品，点开作品详情后点角色上的「收藏」。</p>'
      return
    }
    list.innerHTML = favs.map(f => `
      <article class="favorite-card" data-image="${escapeHtml(f.image)}">
        <img src="${escapeHtml(f.image)}" alt="${escapeHtml(f.title)}" loading="lazy">
        <div>
          <h3>${escapeHtml(f.title)}</h3>
          <p>${escapeHtml(f.text || '')}</p>
        </div>
        <button class="remove-favorite" type="button" aria-label="取消收藏">×</button>
      </article>
    `).join('')
  })
}

document.addEventListener('click', e => {
  const rm = e.target.closest('.remove-favorite')
  if (!rm) return
  const card = rm.closest('.favorite-card')
  if (!card) return
  saveFavs(getFavs().filter(f => f.image !== card.dataset.image))
})

function favButtonHtml(item) {
  const saved = isFav(item.pic)
  return `<button class="fav-btn ${saved ? 'saved' : ''}" type="button"
    data-pic="${escapeHtml(item.pic)}" data-name="${escapeHtml(item.name)}" data-text="${escapeHtml(item.text)}">
    ${saved ? '♥ 已收藏' : '♡ 收藏'}</button>`
}

document.addEventListener('click', e => {
  const btn = e.target.closest('.fav-btn')
  if (!btn) return
  const item = { image: btn.dataset.pic, title: btn.dataset.name, text: btn.dataset.text }
  const added = toggleFav(item)
  btn.classList.toggle('saved', added)
  btn.textContent = added ? '♥ 已收藏' : '♡ 收藏'
  document.querySelectorAll(`.fav-btn[data-pic="${CSS.escape(btn.dataset.pic)}"]`).forEach(b => {
    b.classList.toggle('saved', added)
    b.textContent = added ? '♥ 已收藏' : '♡ 收藏'
  })
})

export function openWork(work) {
  const mask = document.querySelector('#workMask')
  if (!mask) return
  mask.querySelector('.detail-cover').src = work.cover
  mask.querySelector('.detail-cover').alt = work.title
  mask.querySelector('.detail-title').textContent = work.title
  mask.querySelector('.detail-meta').textContent = `${work.year} · ${work.company} · ${work.en}`
  mask.querySelector('.detail-desc').textContent = work.desc
  mask.querySelector('.detail-tags').innerHTML = work.tags.map(t => `<span>${escapeHtml(t)}</span>`).join('')
  const linksEl = mask.querySelector('.detail-links')
  if (linksEl) {
    const links = work.links || []
    linksEl.innerHTML = links.length
      ? `<span class="detail-links-label">作品链接</span>` + links.map(l => `
      <a class="detail-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">
        ${escapeHtml(l.label)}<span aria-hidden="true">↗</span>
      </a>
    `).join('')
      : ''
    linksEl.hidden = links.length === 0
  }
  mask.querySelector('.detail-chars').innerHTML = work.chars.map(c => `
    <div class="char-card">
      <img src="${escapeHtml(c.pic)}" alt="${escapeHtml(c.name)}" loading="lazy">
      <div class="char-info">
        <h3>${escapeHtml(c.name)}</h3>
        <p>${escapeHtml(c.text)}</p>
        ${favButtonHtml(c)}
      </div>
    </div>
  `).join('')
  mask.classList.add('show')
}

function bindMask(mask) {
  if (!mask) return
  mask.addEventListener('click', e => {
    if (e.target === mask || e.target.closest('.close')) mask.classList.remove('show')
  })
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') mask.classList.remove('show')
  })
}

document.addEventListener('DOMContentLoaded', () => {
  renderFavorites()
  bindMask(document.querySelector('#workMask'))
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear()
  })
})
