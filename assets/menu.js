/* Menu: uitklapmenu "Artikelen" (desktop) en menuknop (mobiel). */
(() => {
  const nav = document.querySelector('.lnav');
  if (!nav) return;
  const mb = nav.querySelector('.mbtn'), db = nav.querySelector('.ddb'), dp = document.getElementById('artikelen');
  const isOpen = () => nav.classList.contains('open');
  const setM = o => { nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', String(o)); mb.querySelector('.vh').textContent = o ? 'Menu sluiten' : 'Menu openen'; };
  const setD = o => { dp.classList.toggle('open', o); db.setAttribute('aria-expanded', String(o)); };
  mb.addEventListener('click', () => setM(!isOpen()));
  db.addEventListener('click', () => setD(!dp.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('.lk a')) { setM(false); setD(false); } });
  document.addEventListener('click', e => { if (!e.target.closest('.dd')) setD(false); if (!nav.contains(e.target)) setM(false); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (dp.classList.contains('open')) { setD(false); db.focus(); }
    if (isOpen()) { setM(false); mb.focus(); }
  });
  matchMedia('(min-width: 961px)').addEventListener('change', () => setM(false));
})();
