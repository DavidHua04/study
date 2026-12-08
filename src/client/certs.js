// 证书墙：点一张从墙上取下来摊开；点“挂回去”、点外面或 Esc 挂回原处。
const { s, list } = JSON.parse(document.getElementById('data').textContent);
const dlg = document.getElementById('dlg'), sheet = document.getElementById('sheet');
const $ = id => document.getElementById(id);
let now = null;

function open(b) {
  const r = list[+b.dataset.i];
  now = b; b.classList.add('out');
  sheet.style.setProperty('--c', r.c);
  $('dc').textContent = r.code; $('dt').textContent = r.title; $('ds').textContent = r.sub;
  $('da').textContent = r.school + (r.other ? ` · ${r.other}` : '');
  $('dy').textContent = s.year.replace('{}', r.year);
  $('dn').textContent = r.note; $('dn').hidden = !r.note;
  $('dm').textContent = r.mark;
  $('dg').href = r.url;
  sheet.scrollTop = 0;
  dlg.showModal();
}
// 关上时把墙上的印子盖回去，焦点回到那一张
dlg.addEventListener('close', () => { now?.classList.remove('out'); now?.focus({ preventScroll: true }); now = null; });
$('dx').addEventListener('click', () => dlg.close());
// 点在证书外面（背景上）也挂回去
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
document.addEventListener('click', e => { const b = e.target.closest('.cert'); if (b) open(b); });
