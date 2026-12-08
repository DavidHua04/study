// 唱片架：点一张唱片放上唱机，卡片上记遍数；再点一次、点“放回去”或 Esc 收回去。
const { s, lang, list } = JSON.parse(document.getElementById('data').textContent);
const deck = document.getElementById('deck'), card = document.getElementById('card'), disc = document.getElementById('disc'), lab = document.getElementById('lab');
const esc = v => String(v).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const fill = (str, ...a) => { let i = 0; return str.replace(/\{\}/g, () => String(a[i++])); };
const empty = card.innerHTML;
let now = null, timer = 0;

// 记数：中文写“正”字，一笔一笔；英文画四竖一斜
const ZH = ['M4 4H16', 'M10 4V17', 'M10 10.5H15', 'M5 10.5V17', 'M2 17H18'];
const EN = ['M4 3V19', 'M8 3V19', 'M12 3V19', 'M16 3V19', 'M1 15L19 6'];
function tally(n) {
  const strokes = lang === 'zh' ? ZH : EN;
  let out = '';
  for (let left = n; left > 0; left -= 5) out += `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${strokes.slice(0, Math.min(5, left)).join('')}"/></svg>`;
  return `<div class="tally">${out}</div>`;
}
function stop(focus = true) {
  if (!now) return;
  clearTimeout(timer);
  deck.classList.remove('on', 'spin');
  now.classList.remove('playing');
  card.innerHTML = empty;
  if (focus) now.focus({ preventScroll: true });
  now = null;
}
function play(b) {
  const r = list[+b.dataset.i];
  if (now) { now.classList.remove('playing'); deck.classList.remove('on', 'spin'); clearTimeout(timer); }
  now = b; b.classList.add('playing');
  disc.style.setProperty('--l', r.label);
  disc.style.setProperty('--k', r.ink);
  lab.textContent = r.title;
  // 先让唱片滑上转盘，再放下唱臂开始转
  requestAnimationFrame(() => requestAnimationFrame(() => { deck.classList.add('on'); timer = setTimeout(() => deck.classList.add('spin'), 700); }));
  const meta = [r.kind, r.year].filter(Boolean).join(' · ');
  card.innerHTML = `<h2>${esc(r.title)}</h2>${r.sub ? `<p class="sub">${esc(r.sub)}</p>` : ''}`
    + (r.aka ? `<p>${s.aka}：${esc(r.aka)}</p>` : '')
    + (r.by ? `<p>${s.by}：${esc(r.by)}</p>` : '')
    + `<p>${esc(meta)}</p><p><strong>${fill(s.plays, r.plays)}</strong></p>${tally(r.plays)}`
    + `<button type="button" class="put">${s.close}</button>`;
  if (matchMedia('(max-width: 860px)').matches) deck.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
document.addEventListener('click', e => {
  if (e.target.closest('.put')) return stop();
  const b = e.target.closest('.sleeve');
  if (!b) return;
  if (b === now) return stop();
  play(b);
});
addEventListener('keydown', e => { if (e.key === 'Escape') stop(); });
