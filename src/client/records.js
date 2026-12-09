// 唱片架：点一张唱片（音乐剧是 12 寸，单曲是 7 寸）放上唱机；再点一次、点“放回去”或 Esc 收回去。
// 套装盒点一下打开曲目单，曲目单里的每一首也能放上唱机。
const { s, lang, list } = JSON.parse(document.getElementById('data').textContent);
const knob = document.getElementById('knob');
const deck = document.getElementById('deck'), card = document.getElementById('card'), disc = document.getElementById('disc'), lab = document.getElementById('lab');
const esc = v => String(v).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const fill = (str, ...a) => { let i = 0; return str.replace(/\{\}/g, () => String(a[i++])); };
const empty = card.innerHTML;
let now = null, timer = 0;
const C = lang === 'zh' ? '：' : ': ';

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
  deck.classList.remove('on', 'spin', 'small');
  knob.textContent = '33⅓';
  now.classList.remove('playing');
  card.innerHTML = empty;
  if (focus) now.focus({ preventScroll: true });
  now = null;
}
function play(b) {
  const r = list[+b.dataset.i];
  if (now) { now.classList.remove('playing'); deck.classList.remove('on', 'spin'); clearTimeout(timer); }
  now = b; b.classList.add('playing');
  deck.classList.toggle('small', !!r.single);
  knob.textContent = r.single ? '45' : '33⅓';
  disc.style.setProperty('--l', r.label);
  disc.style.setProperty('--k', r.ink);
  lab.textContent = r.title;
  // 先让唱片滑上转盘，再放下唱臂开始转
  requestAnimationFrame(() => requestAnimationFrame(() => { deck.classList.add('on'); timer = setTimeout(() => deck.classList.add('spin'), 700); }));
  if (r.single) card.innerHTML = `<h2>${esc(r.title)}</h2>${r.sub ? `<p class="sub">${esc(r.sub)}</p>` : ''}<p>${s.artist}${C}${r.by ? esc(r.by) : s.unknown}</p>`
      + (r.with ? `<p>${s.with}${C}${esc(r.with)}</p>` : '')
      + (r.from ? `<p>${s.from}${C}${esc(r.from)}</p>` : '') + `<p>${esc(r.crate)}</p><button type="button" class="put">${s.close}</button>`;
  else card.innerHTML = `<h2>${esc(r.title)}</h2>${r.sub ? `<p class="sub">${esc(r.sub)}</p>` : ''}`
    + (r.aka ? `<p>${s.aka}${C}${esc(r.aka)}</p>` : '')
    + (r.by ? `<p>${s.by}${C}${esc(r.by)}</p>` : '')
    + `<p>${esc([r.kind, r.year].filter(Boolean).join(' · '))}</p><p><strong>${fill(s.plays, r.plays)}</strong></p>${tally(r.plays)}`
    + `<button type="button" class="put">${s.close}</button>`;
  if (matchMedia('(max-width: 860px)').matches) deck.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
// 套装盒：打开时曲目单铺在盒子后面；合上时如果正在放里面的歌，唱片也收回去
function toggle(box) {
  const liner = document.getElementById(box.getAttribute('aria-controls'));
  const open = box.getAttribute('aria-expanded') !== 'true';
  box.setAttribute('aria-expanded', open);
  liner.hidden = !open;
  if (open) liner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  else { if (now && liner.contains(now)) stop(false); box.focus({ preventScroll: true }); }
}
document.addEventListener('click', e => {
  if (e.target.closest('.put')) return stop();
  const box = e.target.closest('.boxset, .shut');
  if (box) return toggle(box.classList.contains('shut') ? box.closest('.liner').previousElementSibling : box);
  const b = e.target.closest('.sleeve, .seven, .trk');
  if (!b) return;
  if (b === now) return stop();
  play(b);
});
addEventListener('keydown', e => { if (e.key === 'Escape') stop(); });
