// 镜头：改的是整张画的 viewBox。全景时看到整间屋子，推近时对准某样东西的 .frame。
const { t, food } = JSON.parse(document.getElementById('data').textContent);
const room = document.getElementById('room'), card = document.getElementById('card');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const W = 1600, H = 900;
let now = null, anim = 0, current = null;

const tall = () => innerWidth / innerHeight < 1.1;
// 全景：整间屋子刚好放下。竖屏贴着顶部，下面留给物件清单。
function overview() {
  const s = Math.min(innerWidth / W, innerHeight / H), w = innerWidth / s, h = innerHeight / s;
  return [(W - w) / 2, tall() ? 0 : (H - h) / 2, w, h];
}
// 推近：东西放在卡片以外的区域正中
function closeup(id, full) {
  const f = room.querySelector(`[data-spot="${id}"] .frame`).getBBox();
  const side = innerWidth >= 900 && !full, aw = side ? innerWidth - 380 : innerWidth, ah = side || full ? innerHeight : innerHeight * .62;
  const s = Math.min(aw / f.width, ah / f.height) * (full ? 1.02 : .86), w = innerWidth / s, h = innerHeight / s;
  return [f.x + f.width / 2 - aw / 2 / s, f.y + f.height / 2 - ah / 2 / s, w, h];
}
const set = v => { now = v; room.setAttribute('viewBox', v.map(n => n.toFixed(2)).join(' ')); };
function fly(to, done) {
  const me = ++anim;
  if (still || !now) { set(to); return done?.(); }
  const from = now, start = performance.now(), ms = 750;
  const ease = q => q < .5 ? 4 * q * q * q : 1 - (-2 * q + 2) ** 3 / 2;
  const step = time => {
    if (me !== anim) return;
    const q = ease(Math.min(1, (time - start) / ms));
    // 宽度按比例插值，缩放看起来才匀速
    const w = from[2] * (to[2] / from[2]) ** q, k = (w - from[2]) / ((to[2] - from[2]) || 1);
    set([0, 1].map(i => from[i] + (to[i] - from[i]) * (to[2] === from[2] ? q : k)).concat(w, from[3] * (to[3] / from[3]) ** q));
    if (q < 1) requestAnimationFrame(step); else done?.();
  };
  requestAnimationFrame(step);
}

function show(id) {
  card.hidden = !id;
  document.body.classList.toggle('near', !!id);
  room.querySelectorAll('[data-spot]').forEach(a => a.classList.toggle('on', a.dataset.spot === id));
  if (!id) return;
  const [name, line] = t.spots[id];
  const go = room.querySelector(`[data-spot="${id}"]`).dataset.go;
  card.innerHTML = `<h2>${name}</h2><p>${line}</p>${go ? '' : `<p class="soon">${t.building}</p>`}<div class="acts">${go ? `<a class="btn" href="${go}">${t.enter}</a>` : ''}<a class="btn back" href="#">${t.back}</a></div>`;
}
function route(first) {
  const id = location.hash.slice(1), ok = id && room.querySelector(`[data-spot="${id}"]`) ? id : null;
  const was = current;
  current = ok;
  show(ok);
  if (first && !now) set(ok ? closeup(ok) : overview());
  fly(ok ? closeup(ok) : overview(), () => {
    if (ok) card.querySelector('.btn')?.focus({ preventScroll: true });
    else if (was) room.querySelector(`[data-spot="${was}"]`)?.focus({ preventScroll: true });
  });
}

// 地图：推近以后直接走进食案卷宗。从那边退回来时，先停在地图前，再拉远。
room.addEventListener('click', e => {
  const a = e.target.closest('[data-spot]');
  if (!a?.dataset.go || location.hash === '#map') return;
  e.preventDefault();
  history.pushState(null, '', '#map');
  current = 'map'; document.body.classList.add('near');
  fly(closeup('map', true), () => location.assign(a.dataset.go));
});
addEventListener('hashchange', () => { if (location.href.endsWith('#')) history.replaceState(null, '', location.pathname); route(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && current) location.hash = ''; });
addEventListener('resize', () => { anim++; set(current ? closeup(current) : overview()); });
addEventListener('pageshow', e => {
  if (location.hash !== '#map') return;
  set(closeup('map', true));
  history.replaceState(null, '', location.pathname);
  setTimeout(() => route(), e.persisted ? 50 : 300);
});
route(true);
