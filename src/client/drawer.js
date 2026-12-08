// 卡片目录：拉开一个抽屉（地址里记着是哪个），回形针夹着的一叠点开铺平。
const fronts = [...document.querySelectorAll('.front')];
function open(id, push) {
  for (const f of fronts) {
    const on = f.dataset.id === id;
    f.setAttribute('aria-pressed', String(on));
    document.getElementById(f.dataset.id).hidden = !on;
  }
  if (push) history.replaceState(null, '', id ? '#' + id : location.pathname);
}
document.addEventListener('click', e => {
  const f = e.target.closest('.front');
  if (f) {
    const on = f.getAttribute('aria-pressed') !== 'true';
    open(on ? f.dataset.id : null, true);
    if (on) document.getElementById(f.dataset.id).scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  const st = e.target.closest('.stack');
  if (st) {
    const g = st.parentElement, on = !g.classList.contains('open');
    g.classList.toggle('open', on);
    st.setAttribute('aria-expanded', String(on));
    st.querySelector('.peek').hidden = on;
  }
});
addEventListener('keydown', e => { if (e.key === 'Escape') { const g = document.querySelector('.group.open'); if (g) g.querySelector('.stack').click(); else open(null, true); } });
open(/^#d\d+$/.test(location.hash) ? location.hash.slice(1) : 'd0', false);
