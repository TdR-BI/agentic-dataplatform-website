/* Menu: uitklapmenu's "Oplossingen" en "Artikelen" en menuknop (mobiel).
   In het mobiele menu vouwen beide delen apart uit; het deel met de huidige pagina staat meteen open. */
(() => {
  const nav = document.querySelector('.lnav');
  if (!nav) return;
  const mb = nav.querySelector('.mbtn');
  const dds = [...nav.querySelectorAll('.dd')].map(d => ({knop: d.querySelector('.ddb'), lijst: d.querySelector('.ddp')}));
  const isOpen = () => nav.classList.contains('open');
  const setM = o => { nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', String(o)); mb.querySelector('.vh').textContent = o ? 'Menu sluiten' : 'Menu openen'; };
  /* er is hoogstens één uitklapmenu tegelijk open */
  const setD = welke => dds.forEach(d => { const o = d === welke; d.lijst.classList.toggle('open', o); d.knop.setAttribute('aria-expanded', String(o)); });
  mb.addEventListener('click', () => { const o = !isOpen(); setM(o); setD(o ? dds.find(d => d.lijst.querySelector('[aria-current=page]')) : null); });
  dds.forEach(d => d.knop.addEventListener('click', () => setD(d.lijst.classList.contains('open') ? null : d)));
  nav.addEventListener('click', e => { if (e.target.closest('.lk a')) { setM(false); setD(null); } });
  document.addEventListener('click', e => { if (!e.target.closest('.dd, .mbtn')) setD(null); if (!nav.contains(e.target)) setM(false); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const d = dds.find(d => d.lijst.classList.contains('open'));
    if (d) { setD(null); d.knop.focus(); }
    if (isOpen()) { setM(false); mb.focus(); }
  });
  matchMedia('(min-width: 961px)').addEventListener('change', () => { setM(false); setD(null); });
})();
