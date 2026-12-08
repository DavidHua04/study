// 书架：点书把它抽出来、出一张纸条；点函套把整套书立出来。Esc 或“放回去”都能收回。
const { s } = JSON.parse(document.getElementById('data').textContent);
const note = document.getElementById('note');
const fill = (str, ...a) => { let i = 0; return str.replace(/\{(\d*)\}/g, (_, n) => String(a[n === '' ? i++ : +n])); };
const esc = v => String(v).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
let out = null;

function close(focus = true) {
  if (!out) return;
  out.classList.remove('out');
  out.closest('.group').classList.remove('lit');
  note.hidden = true;
  if (focus) out.focus({ preventScroll: true });
  out = null;
}
function pull(b) {
  const g = b.closest('.group'), same = b.dataset.series ? 0 : g.querySelectorAll('.slot:not(.vol) .book').length - 1;
  close(false);
  out = b; b.classList.add('out');
  if (same > 0) g.classList.add('lit');
  const author = g.dataset.author, d = b.dataset;
  let html = `<h3>${esc(d.title)}</h3>${d.other ? `<p class="sub">${esc(d.other)}</p>` : ''}`;
  html += `<p>${author ? `${s.by}：${esc(author)}` : s.unknown}</p>`;
  if (d.series) html += `<p>${fill(s.vol, esc(d.series), d.vol)}</p>`;
  if (d.vols) {
    const vols = JSON.parse(d.vols);
    html += `<p>${fill(s.series, vols.length)}</p><ol>${vols.map(v => `<li>${esc(v)}</li>`).join('')}</ol>`;
  }
  if (same > 0) html += `<p>${fill(s.same, same)}</p>`;
  html += `<button type="button" class="put">${s.close}</button>`;
  note.innerHTML = html;
  note.hidden = false;
}
document.addEventListener('click', e => {
  if (e.target.closest('.put')) return close();
  const b = e.target.closest('.book');
  if (!b) return close(false);
  if (b.classList.contains('case')) {
    const g = b.closest('.group'), open = b.getAttribute('aria-expanded') !== 'true';
    for (const c of g.querySelectorAll('.case[aria-expanded="true"]')) if (c !== b) c.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-expanded', String(open));
    for (const v of g.querySelectorAll('.vol')) v.classList.toggle('show', open && v.dataset.of === b.dataset.key);
    b.title = open ? s.shut : s.open;
  }
  if (b === out) return close();
  pull(b);
});
addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
