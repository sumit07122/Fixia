/* Project estimator */
(() => {
  const $ = id => document.getElementById(id), form = $('calc'), inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
  let text = '';
  function update() {
    const type = form.querySelector('[name=type]:checked'), feats = [...form.querySelectorAll('#featList input:checked')], speed = +form.querySelector('[name=speed]:checked').value;
    const raw = (+type.dataset.base + feats.reduce((n, f) => n + +f.dataset.cost, 0)) * speed;
    const total = Math.round(raw / 500) * 500, base = +type.dataset.days + Math.min(10, feats.length * 2), days = Math.max(10, Math.round(base * (speed > 1 ? 0.65 : 1)));
    $('calcPrice').textContent = inr(total); $('calcTimeline').textContent = `About ${days} working days`;
    $('m1').textContent = inr(total * 0.3); $('m2').textContent = inr(total * 0.4); $('m3').textContent = inr(total * 0.3);
    const extras = feats.map(f => f.dataset.label.toLowerCase()).join(', ');
    const ask = `I want to build a ${type.dataset.label.toLowerCase()}${extras ? ` with ${extras}` : ''}. The estimator suggested about ${inr(total)} and ${days} working days.`;
    $('lockInBtn').href = `/contact?type=${encodeURIComponent(type.value)}&p=${encodeURIComponent(ask)}`;
    text = `FIXIA estimate\n${type.dataset.label}\n${extras ? 'Includes: ' + extras + '\n' : ''}About ${inr(total)}, ${days} working days\nPayments: 30% to begin, 40% midway, 30% at launch\nThis is an estimate, not a quote.`;
  }
  form.addEventListener('change', update);
  $('copyBtn').addEventListener('click', async () => {
    const b = $('copyBtn');
    try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; } catch (e) { b.textContent = 'Copy failed'; }
    setTimeout(() => { b.textContent = 'Copy it'; }, 2200);
  });
  update();
})();
