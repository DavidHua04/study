// 幻灯机：点一片推进去，灯亮、幕布上映出来；再点一次、点“取下来”或 Esc 收回去。
const { s, list } = JSON.parse(document.getElementById('data').textContent);
const theatre = document.getElementById('theatre'), pic = document.getElementById('pic'), tag = document.getElementById('tag');
const pt = document.getElementById('pt'), ps = document.getElementById('ps'), py = document.getElementById('py');
const esc = v => String(v).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
let now = null;

function out(focus = true) {
  if (!now) return;
  theatre.classList.remove('on');
  now.classList.remove('in');
  tag.hidden = true;
  // 收回去时回到那一片所在的位置
  if (focus) { now.focus({ preventScroll: true }); now.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  now = null;
}
function show(b) {
  const r = list[+b.dataset.i];
  if (now) now.classList.remove('in');
  theatre.classList.remove('on');
  now = b; b.classList.add('in');
  pic.style.setProperty('--g', r.tint);
  pic.dataset.m = r.motif;
  pt.textContent = r.title; ps.textContent = r.sub; py.textContent = r.year;
  tag.innerHTML = `<p>${esc(r.box)}${r.year ? ` · ${r.year}` : ''}</p>`
    + (r.set.length ? `<p>${s.set}</p><ul>${r.set.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '')
    + `<button type="button" class="put">${s.close}</button>`;
  tag.hidden = false;
  // 换片时灯先暗一下
  requestAnimationFrame(() => requestAnimationFrame(() => theatre.classList.add('on')));
  // 幕布不在眼前就滚上去看
  if (theatre.getBoundingClientRect().top < 60) scrollTo({ top: scrollY + theatre.getBoundingClientRect().top - 64, behavior: 'smooth' });
}
document.addEventListener('click', e => {
  if (e.target.closest('.put')) return out();
  const b = e.target.closest('.slide');
  if (!b) return;
  if (b === now) return out();
  show(b);
});
addEventListener('keydown', e => { if (e.key === 'Escape') out(); });
