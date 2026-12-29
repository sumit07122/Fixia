/* Homepage scenes: the bug and the mess. */
(() => {
  const $ = id => document.getElementById(id), all = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = t => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  const boot = $('boot'), host = boot.querySelector('.form'), flood = $('flood'), mess = $('mess');

  /* Messy notes: [style, before, after, status] */
  const BIZ = {
    Gym: [['reg', 'Ravi – fees?? ask again', 'Fee reminder to Ravi', 'Sent'], ['wa', 'bhaiya gym kal open hai?', 'Holiday timings', 'Auto-reply'], ['xl', 'members_final_v7.xlsx', 'Member list', 'Live'], ['stk', 'Aman’s plan ended!!', 'Aman’s renewal', 'Paid'], ['reg', 'Attendance page torn', 'Today’s check-ins', 'QR scan']],
    Coaching: [['wa', 'Sir aaj class hai kya?', 'Today’s timetable', 'Shared'], ['reg', 'Test marks – Batch B (old)', 'Batch B results', 'Published'], ['xl', 'fees_june_NEW(2).xlsx', 'June fees', 'Tracked'], ['stk', 'Call Neha’s parents!', 'Message to parents', 'Sent'], ['reg', 'New admission – no. missing', 'New admission', 'Saved']],
    Snooker: [['reg', '2 coke, 1 maggi – who?', 'Snacks on Table 2', 'Billed'], ['wa', 'bhai table khali hai?', 'Table availability', 'Live'], ['xl', 'expenses_old_copy.xlsx', 'Daily expenses', 'Logged'], ['stk', 'Table 4 started… 6:15?', 'Table 4 timer', 'Running'], ['reg', 'Cash short ₹340 again', 'Tonight’s cash', 'Matched']],
    Shop: [['reg', 'Udhaar – Sharma ji', 'Sharma ji’s balance', 'Reminded'], ['wa', 'Size L available?', 'Size L in stock', 'Online'], ['xl', 'stock_final_FINAL.xlsx', 'Stock count', 'Live'], ['stk', 'ORDER MORE HOODIES', 'Low stock alert', 'Reordered'], ['reg', 'Bill book finished!', 'Bill on WhatsApp', 'Sent']],
    Travel: [['reg', 'Seat 14 given twice??', 'Seat 14', 'One owner'], ['wa', '2 seats Manali pls', 'Seats 12 and 13', 'Booked'], ['xl', 'bus_list_v3_new.xlsx', 'Passenger list', 'Live'], ['stk', 'Who paid advance?', 'Advance payments', 'Tracked'], ['wa', 'Pickup kahan se hai?', 'Pickup details', 'Shared']],
  };
  const POS = [[-0.42, -0.16, -11], [0.34, -0.12, 8], [-0.3, 0.05, 6], [0.4, 0.12, -7], [-0.2, 0.26, 9]];
  let cur = 'Gym', clean = still ? 1 : 0;
  $('pick').innerHTML = Object.keys(BIZ).map(b => `<button type="button" class="chip" aria-pressed="${b === cur}">${b}</button>`).join('');
  const fill = () => { $('biz').textContent = cur + ' example'; $('rows').innerHTML = BIZ[cur].map(([k, a, b, c]) => `<div class="it"><div class="neat"><b>${b}</b><span>${c}</span></div><div class="scrap ${k}" aria-hidden="true">${a}</div></div>`).join(''); tidy(clean); };
  $('pick').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; cur = b.textContent; all('button', $('pick')).forEach(x => x.setAttribute('aria-pressed', x === b)); fill(); if (!still) all('.it').forEach((el, i) => el.animate([{ opacity: 0, scale: '.6' }, { opacity: 1, scale: '1' }], { duration: 500, delay: i * 55, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' })); });
  function tidy(p) {
    const desk = $('app').parentElement, w = desk.clientWidth, h = desk.clientHeight, small = innerWidth <= 860; let done = 0;
    all('.it').forEach((el, i) => {
      const t = ease(clamp((p - i * 0.11) / 0.45)), k = 1 - t, [x, y, r] = POS[i]; if (t > 0.95) done++;
      el.style.transform = `translate(${x * w * k * (small ? 0.45 : 0.8)}px,${y * h * k * (small ? 0.35 : 1)}px) rotate(${r * k}deg)`;
      el.children[0].style.opacity = clamp((t - 0.5) / 0.35); el.children[1].style.opacity = clamp(1 - (t - 0.42) / 0.35);
    });
    $('app').style.setProperty('--on', clamp(p / 0.4)); $('app').classList.toggle('done', done === 5);
    $('left').textContent = done === 5 ? 'All fixed' : `${5 - done} bug${done === 4 ? '' : 's'} left`;
  }
  fill();
  if (still) { boot.classList.add('calm'); return; }

  /* The bug bursts, orange floods in, the mark is built */
  let fresh = true;
  function bug(p) {
    const small = innerWidth <= 860;
    if (!host.scrub) return;
    if (p < 0.015 && fresh) return; // let the entrance play first
    fresh = false;
    const burst = clamp(p / 0.4), build = clamp((p - 0.4) / 0.45), dark = clamp((p - 0.3) / 0.16);
    if (p < 0.4) host.scrub('bug', 'scatter', burst, dark, 1 + burst * 0.35); else host.scrub('scatter', 'mark', build, dark, 1.35 - build * 0.35);
    const r = ease(clamp((p - 0.22) / 0.36));
    flood.style.clipPath = `circle(${r * 125}% at ${small ? '50% 58%' : '71% 60%'})`; document.querySelector('.nav').classList.toggle('onfire', r > 0.8 && y < boot.offsetTop + boot.offsetHeight - 60);
  }
  $('squash').addEventListener('click', () => {
    const from = scrollY, to = boot.offsetTop + (boot.offsetHeight - innerHeight) * 0.97, t0 = performance.now(); let stop = false;
    ['wheel', 'touchstart', 'keydown'].forEach(n => addEventListener(n, () => { stop = true; }, { once: true, passive: true }));
    const go = n => { const t = clamp((n - t0) / 2300); if (stop) return; scrollTo({ top: from + (to - from) * t, behavior: 'instant' }); if (t < 1) requestAnimationFrame(go); }; requestAnimationFrame(go);
  });

  /* One eased scroll value drives every scene, so motion feels smooth */
  let y = scrollY, raf = 0;
  const at = el => clamp((y - el.offsetTop) / Math.max(1, el.offsetHeight - innerHeight));
  function draw() {
    raf = 0; const d = scrollY - y; y = Math.abs(d) < 0.4 ? scrollY : y + d * 0.16;
    const seen = el => y + innerHeight > el.offsetTop - 100 && y < el.offsetTop + el.offsetHeight + 100;
    if (seen(boot)) bug(at(boot));
    if (seen(mess)) { clean = clamp((at(mess) - 0.08) / 0.72); tidy(clean); }
    if (y !== scrollY) ask();
  }
  const ask = () => { if (!raf) raf = requestAnimationFrame(draw); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); addEventListener('load', ask);
  host.addEventListener('ready', ask); ask(); document.fonts?.ready.then(ask);
})();
