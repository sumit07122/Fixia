/* Homepage: the bug, played once, and the before and after notes. */
(() => {
  const $ = id => document.getElementById(id), all = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = t => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  const play = (ms, step, done) => { if (still) { step(1); done?.(); return; } const t0 = performance.now(); const go = n => { const t = clamp((n - t0) / ms); step(t); if (t < 1) requestAnimationFrame(go); else done?.(); }; requestAnimationFrame(go); };

  /* The bug bursts, orange floods in, the mark is built. Once. */
  const host = document.querySelector('#boot .form'), flood = $('flood'), first = document.querySelector('#boot .a');
  let squashed = false;
  function frame(p) {
    const burst = clamp(p / 0.4), build = clamp((p - 0.4) / 0.6), dark = clamp((p - 0.25) / 0.2);
    if (p < 0.4) host.scrub?.('bug', 'scatter', burst, dark, 1 + burst * 0.15); else host.scrub?.('scatter', 'mark', build, dark, 1.15 - build * 0.15);
    const r = ease(clamp((p - 0.12) / 0.5)); flood.style.clipPath = r >= 1 ? 'none' : `circle(${r * 125}% at ${innerWidth <= 860 ? '50% 52%' : '71% 58%'})`;
  }
  function squash(byHand) {
    if (squashed) return; squashed = true; flood.classList.add('live'); setTimeout(() => document.querySelector('.nav').classList.add('onfire'), 700);
    play(2000, frame, () => { first.inert = true; if (byHand) flood.querySelector('.btn').focus({ preventScroll: true }); });
  }
  $('squash').addEventListener('click', () => squash(true));

  /* Notes before, a tidy app after */
  // [style, before, after, status]
  const BIZ = {
    Gym: [['reg', 'Ravi – fees?? ask again', 'Fee reminder to Ravi', 'Sent'], ['wa', 'bhaiya gym kal open hai?', 'Holiday timings', 'Auto-reply'], ['xl', 'members_final_v7.xlsx', 'Member list', 'Live'], ['stk', 'Aman’s plan ended!!', 'Aman’s renewal', 'Paid'], ['reg', 'Attendance page torn', 'Today’s check-ins', 'QR scan']],
    Coaching: [['wa', 'Sir aaj class hai kya?', 'Today’s timetable', 'Shared'], ['reg', 'Test marks – Batch B (old)', 'Batch B results', 'Published'], ['xl', 'fees_june_NEW(2).xlsx', 'June fees', 'Tracked'], ['stk', 'Call Neha’s parents!', 'Message to parents', 'Sent'], ['reg', 'New admission – no. missing', 'New admission', 'Saved']],
    Snooker: [['reg', '2 coke, 1 maggi – who?', 'Snacks on Table 2', 'Billed'], ['wa', 'bhai table khali hai?', 'Table availability', 'Live'], ['xl', 'expenses_old_copy.xlsx', 'Daily expenses', 'Logged'], ['stk', 'Table 4 started… 6:15?', 'Table 4 timer', 'Running'], ['reg', 'Cash short ₹340 again', 'Tonight’s cash', 'Matched']],
    Shop: [['reg', 'Udhaar – Sharma ji', 'Sharma ji’s balance', 'Reminded'], ['wa', 'Size L available?', 'Size L in stock', 'Online'], ['xl', 'stock_final_FINAL.xlsx', 'Stock count', 'Live'], ['stk', 'ORDER MORE HOODIES', 'Low stock alert', 'Reordered'], ['reg', 'Bill book finished!', 'Bill on WhatsApp', 'Sent']],
    Travel: [['reg', 'Seat 14 given twice??', 'Seat 14', 'One owner'], ['wa', '2 seats Manali pls', 'Seats 12 and 13', 'Booked'], ['xl', 'bus_list_v3_new.xlsx', 'Passenger list', 'Live'], ['stk', 'Who paid advance?', 'Advance payments', 'Tracked'], ['wa', 'Pickup kahan se hai?', 'Pickup details', 'Shared']],
  };
  const POS = [[-0.24, -0.1, -8], [0.24, -0.08, 7], [-0.2, 0.03, 5], [0.24, 0.08, -6], [-0.12, 0.14, 7]];
  let cur = 'Gym', clean = 1, run = 0;
  function tidy(p) {
    clean = p; const w = $('desk').clientWidth, h = $('desk').clientHeight; let done = 0;
    all('.it').forEach((el, i) => {
      const t = ease(clamp((p - i * 0.1) / 0.6)), k = 1 - t, [x, y, r] = POS[i]; if (t > 0.95) done++;
      el.style.transform = `translate(${x * Math.min(w, 760) * k * (w < 480 ? 0.75 : 1)}px,${y * h * k * (w < 480 ? 0.6 : 1)}px) rotate(${r * k}deg)`;
      el.children[0].style.opacity = clamp((t - 0.5) / 0.35); el.children[1].style.opacity = clamp(1 - (t - 0.42) / 0.35);
    });
    $('app').style.setProperty('--on', clamp(p / 0.4)); $('app').classList.toggle('done', done === 5);
    $('left').textContent = done === 5 ? 'All fixed' : `${5 - done} bug${done === 4 ? '' : 's'} left`;
  }
  const fill = () => { $('biz').textContent = cur + ' example'; $('rows').innerHTML = BIZ[cur].map(([k, a, b, c]) => `<div class="it"><div class="neat"><b>${b}</b><span>${c}</span></div><div class="scrap ${k}" aria-hidden="true">${a}</div></div>`).join(''); tidy(clean); };
  function show(after) {
    $('tBefore').setAttribute('aria-pressed', !after); $('tAfter').setAttribute('aria-pressed', after);
    const from = clean, to = after ? 1 : 0, mine = ++run; if (from !== to) play(900, t => { if (mine === run) tidy(from + (to - from) * t); });
  }
  $('pick').innerHTML = Object.keys(BIZ).map(b => `<button type="button" class="chip" aria-pressed="${b === cur}">${b}</button>`).join('');
  $('pick').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; cur = b.textContent; all('button', $('pick')).forEach(x => x.setAttribute('aria-pressed', x === b)); fill(); });
  $('tBefore').addEventListener('click', () => show(false)); $('tAfter').addEventListener('click', () => show(true));
  fill(); addEventListener('resize', () => tidy(clean));
  if (still) return;

  tidy(0); $('tBefore').setAttribute('aria-pressed', true); $('tAfter').setAttribute('aria-pressed', false);
  const once = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; once.disconnect(); setTimeout(() => run || show(true), 900); }, { threshold: 0.6 }); once.observe($('desk'));
  // Plays by itself once if nobody has touched it and it is still in view
  setTimeout(() => { if (!document.hidden && scrollY < 80 && !first.contains(document.activeElement)) squash(false); }, 4200);
})();
