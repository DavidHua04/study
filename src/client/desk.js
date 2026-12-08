// 2.5D 书房的镜头。世界坐标和页面里一样：背墙 z = 0，眼睛平时在 (800, 100, 900)。
// 推近：眼睛沿着“眼睛 → 目标”这条线往前走，目标在画面上的位置不变、只变大；
// 再挪透视原点，把目标挪到卡片以外区域的正中。
const { t, spots } = JSON.parse(document.getElementById('data').textContent);
const fitEl = document.getElementById('fit'), stage = fitEl.querySelector('.stage'), world = fitEl.querySelector('.world');
const card = document.getElementById('card'), chair = document.getElementById('chair');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const D = 900, HOME = { ex: 800, ey: 100, ez: 900, ox: 800, oy: 100, k: 0, cx: 920, cy: 520 };
const LAMP = [1070, 367, 80], CANDLE = [600, 350, 30], WIN = [610, 250, 0];
const grad = id => document.getElementById(id);
const lights = { lamp: grad('lampG'), candle: grad('candleG'), window: grad('windowG'), dark: grad('dark') };

let fitS = 1, offX = 0, offY = 0;
let cam = { ...HOME }, from = null, to = HOME, t0 = 0, done = null, current = null;
const box = {};
const aim = { x: 0, y: 0 }, sway = { x: 0, y: 0 };

function size() {
  fitS = Math.max(innerWidth / 1600, innerHeight / 1000);
  offX = (innerWidth - 1600 * fitS) / 2; offY = (innerHeight - 1000 * fitS) / 2;
  fitEl.style.transform = `translate(${offX}px, ${offY}px) scale(${fitS})`;
}
// 每样东西在全景里占多大（页面单位），决定要推多近
function measure() {
  apply(HOME, 0, 0);
  for (const id in spots) {
    const r = document.querySelector(`[data-spot="${id}"] .ring`).getBoundingClientRect();
    box[id] = { w: Math.min(r.width, innerWidth) / fitS, h: Math.min(r.height, innerHeight) / fitS };
  }
}
function shot(id, full) {
  const { p: [px, py, pz], k: least = 0 } = spots[id];
  const side = innerWidth >= 900 && !full;
  const aw = side ? innerWidth - 380 : innerWidth, ah = side || full ? innerHeight : innerHeight * .62;
  const m = Math.min(aw / fitS / box[id].w, ah / fitS / box[id].h) * (full ? 1.15 : .8);
  const k = Math.min(full ? .86 : .72, Math.max(least, 1 - 1 / m));
  const cx = (aw / 2 - offX) / fitS, cy = (ah / 2 - offY) / fitS;
  const s = D / (HOME.ez - pz), sx = HOME.ox + (px - HOME.ex) * s, sy = HOME.oy + (py - HOME.ey) * s;
  return { ex: HOME.ex + (px - HOME.ex) * k, ey: HOME.ey + (py - HOME.ey) * k, ez: HOME.ez + (pz - HOME.ez) * k, ox: cx - (sx - HOME.ox), oy: cy - (sy - HOME.oy), k, cx, cy };
}

function apply(c, dx, dy) {
  const ex = c.ex + dx, ey = c.ey + dy;
  stage.style.perspectiveOrigin = `${c.ox}px ${c.oy}px`;
  world.style.transform = `translate3d(${c.ox - ex}px, ${c.oy - ey}px, ${D - c.ez}px)`;
  // 光晕是盖在画面上的，跟着灯在画面上的位置走
  const proj = ([x, y, z]) => [c.ox + (x - ex) * D / (c.ez - z), c.oy + (y - ey) * D / (c.ez - z)];
  const zoom = 1 / (1 - c.k);
  for (const [g, p, r] of [[lights.lamp, LAMP, 460], [lights.candle, CANDLE, 170], [lights.window, WIN, 300]]) {
    const [x, y] = proj(p);
    g.setAttribute('cx', x.toFixed(1)); g.setAttribute('cy', y.toFixed(1)); g.setAttribute('r', (r * zoom).toFixed(0));
  }
  lights.dark.setAttribute('cx', c.cx.toFixed(1)); lights.dark.setAttribute('cy', c.cy.toFixed(1)); lights.dark.setAttribute('r', (980 * (1 + c.k * .6)).toFixed(0));
  // 椅子离眼睛最近，一推近就沉下去
  chair.style.opacity = Math.max(0, 1 - c.k * 3).toFixed(3);
  chair.style.transform = `translateY(${(c.k * 500).toFixed(1)}px) scale(${(1 + c.k).toFixed(3)})`;
}

const ease = q => q < .5 ? 4 * q * q * q : 1 - (-2 * q + 2) ** 3 / 2;
function fly(target, then) {
  if (still) { cam = { ...target }; from = null; then?.(); return; }
  from = { ...cam }; to = target; t0 = performance.now(); done = then;
}
let last = '';
function frame(now) {
  if (from) {
    const q = ease(Math.min(1, (now - t0) / 950));
    for (const key in to) cam[key] = from[key] + (to[key] - from[key]) * q;
    if (q >= 1) { from = null; const d = done; done = null; d?.(); }
  }
  if (!still) { sway.x += (aim.x - sway.x) * .05; sway.y += (aim.y - sway.y) * .05; }
  const k = 1 - cam.k, dx = sway.x * 36 * k, dy = sway.y * 16 * k;
  const key = [cam.ex, cam.ey, cam.ez, cam.ox, cam.oy, dx, dy].map(n => n.toFixed(2)).join();
  if (key !== last) { last = key; apply(cam, dx, dy); }
  requestAnimationFrame(frame);
}

function show(id) {
  card.hidden = !id;
  document.body.classList.toggle('near', !!id);
  if (!id) return;
  // 第三项是一串条目：写完了的东西，不用再说“还在布置”
  const [name, line, list] = t.spots[id], go = spots[id].go;
  card.innerHTML = `<h2>${name}</h2><p>${line}</p>${list ? `<ul>${list.map(x => `<li>${x}</li>`).join('')}</ul>` : go ? '' : `<p class="soon">${t.building}</p>`}<div class="acts">${go ? `<a class="btn" href="${go}">${t.enter}</a>` : ''}<a class="btn back" href="#">${t.back}</a></div>`;
}
function route() {
  const id = location.hash.slice(1), ok = spots[id] ? id : null, was = current;
  current = ok;
  show(ok);
  fly(ok ? shot(ok) : HOME, () => {
    if (ok) card.querySelector('.btn')?.focus({ preventScroll: true });
    else if (was) document.querySelector(`[data-spot="${was}"]`)?.focus({ preventScroll: true });
  });
}

// 带 go 的东西（地图、书架、唱片、暗格）：推到占满画面，直接走进去；从那边退回来时先停在它上面，再拉远
document.addEventListener('click', e => {
  const a = e.target.closest('[data-spot]'), id = a?.dataset.spot;
  if (!a || !spots[id].go || current === id) return;
  e.preventDefault();
  history.pushState(null, '', '#' + id);
  current = id; document.body.classList.add('near'); card.hidden = true;
  fly(shot(id, true), () => location.assign(spots[id].go));
});
addEventListener('hashchange', () => { if (location.href.endsWith('#')) history.replaceState(null, '', location.pathname); route(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && current) location.hash = ''; });
addEventListener('pointermove', e => { aim.x = e.clientX / innerWidth - .5; aim.y = e.clientY / innerHeight - .5; });
addEventListener('resize', () => { size(); measure(); from = null; cam = current ? shot(current) : { ...HOME }; last = ''; });
const back = () => { const id = location.hash.slice(1); return spots[id]?.go ? id : null; };
addEventListener('pageshow', e => {
  const id = back();
  if (!id) return;
  cam = shot(id, true); from = null; last = '';
  history.replaceState(null, '', location.pathname);
  setTimeout(route, e.persisted ? 50 : 300);
});

size(); measure();
// #map、#shelf 这类是从里面回来（后退或拉丝带），交给 pageshow 先停在上面再拉远
if (spots[location.hash.slice(1)] && !back()) { current = location.hash.slice(1); show(current); cam = shot(current); }
requestAnimationFrame(frame);
