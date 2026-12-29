/* Shared behaviour for every page. */
(() => {
  const root = document.documentElement; root.classList.add('js');
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const all = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

  // Menu
  const menu = document.getElementById('menu'), open = document.getElementById('menuBtn');
  if (menu && open) {
    open.addEventListener('click', () => menu.showModal());
    menu.addEventListener('click', e => { if (e.target.closest('a,.x')) menu.close(); });
    matchMedia('(min-width:861px)').addEventListener('change', () => menu.open && menu.close());
  }

  // Close any side sheet by clicking outside it
  document.addEventListener('click', e => { if (e.target.matches?.('dialog.sheet')) e.target.close(); });

  // Images reveal once
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { all('.cut', e.target).forEach(x => x.classList.add('in')); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  all('.cut').forEach(el => seen.observe(el.parentElement));

  // Statement fills as it is read
  const say = document.querySelector('[data-words]'); let words = [];
  if (say && !still) { say.innerHTML = say.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(' '); words = all('span', say); }

  // Buttons lean to the pointer
  if (!still && matchMedia('(hover:hover) and (pointer:fine)').matches) all('.btn').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.14}px ${(e.clientY - r.top - r.height / 2) * 0.2}px`; });
    b.addEventListener('pointerleave', () => { b.style.translate = ''; });
  });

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

  // Type that stretches as it crosses the screen
  const wide = still ? [] : all('[data-stretch]');

  // One scroll loop
  const nav = document.querySelector('.nav'); let last = 0, tick = false;
  const run = () => {
    tick = false; const y = scrollY, h = innerHeight;
    nav.classList.toggle('solid', y > 40);
    if (Math.abs(y - last) > 6) { nav.classList.toggle('up', y > last && y > h * 0.6); last = y; }
    wide.forEach(el => { const r = el.getBoundingClientRect(); if (r.bottom > 0 && r.top < h) el.style.setProperty('--st', 50 + 100 * clamp((h - r.top) / (h * 0.7)) + '%'); });
    if (words.length) { const r = say.getBoundingClientRect(), p = clamp((h * 0.86 - r.top) / (h * 0.42 + r.height * 0.7)); words.forEach((w, i) => w.style.setProperty('--o', 0.16 + 0.84 * clamp(p * (words.length + 3) - i))); }
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener('resize', run); run();
})();
