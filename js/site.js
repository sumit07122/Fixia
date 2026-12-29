/* Shared behaviour for every page. */
(() => {
  const root = document.documentElement; root.classList.add('js');
  const all = (s, r = document) => [...r.querySelectorAll(s)];

  // Menu
  const menu = document.getElementById('menu'), open = document.getElementById('menuBtn');
  if (menu && open) {
    open.addEventListener('click', () => menu.showModal());
    menu.addEventListener('click', e => { if (e.target.closest('a,.x')) menu.close(); });
    matchMedia('(min-width:861px)').addEventListener('change', () => menu.open && menu.close());
  }

  // Close any side sheet by clicking outside it
  document.addEventListener('click', e => { if (e.target.matches?.('dialog.sheet')) e.target.close(); });

  // Service showcase: each row gives the blocks a new form
  const show = document.querySelector('.show');
  if (show) {
    const host = show.querySelector('.form'), text = show.querySelector('.say'), rows = all('.rows a', show); let on = null;
    const pick = a => { if (a === on) return; on = a; rows.forEach(r => r.classList.toggle('on', r === a)); host.morph?.(a.dataset.morph); if (text) text.textContent = a.querySelector('small').textContent; };
    rows.forEach(a => { a.addEventListener('pointerenter', e => e.pointerType === 'mouse' && pick(a)); a.addEventListener('focus', () => pick(a)); });
    pick(rows[0]);
    const line = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && innerWidth <= 860) pick(e.target); }), { rootMargin: '-58% 0px -38% 0px' });
    rows.forEach(a => line.observe(a));
  }

  // One scroll loop
  const nav = document.querySelector('.nav'); let last = 0, tick = false;
  const run = () => {
    tick = false; const y = scrollY, h = innerHeight;
    nav.classList.toggle('solid', y > 40);
    if (Math.abs(y - last) > 6) { nav.classList.toggle('up', y > last && y > h * 0.6); last = y; }
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener('resize', run); run();
})();
