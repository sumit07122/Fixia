/* Contact form. Sends to /api/inquiry and falls back to WhatsApp if it cannot be saved. */
(() => {
  const $ = id => document.getElementById(id), q = new URLSearchParams(location.search), form = $('contactForm');
  const f = { problem: $('userProblem'), need: $('userNeed'), name: $('userName'), biz: $('userBiz'), phone: $('userPhone'), email: $('userEmail') };

  if (q.get('p')) f.problem.value = q.get('p').slice(0, 3000);
  if (q.get('biz')) f.biz.value = q.get('biz').slice(0, 120);
  const type = (q.get('type') || '').toLowerCase(), has = (...w) => w.some(x => type.includes(x));
  if (has('auto', 'bot')) f.need.value = 'Automation & Integrations';
  else if (has('erp', 'manage')) f.need.value = 'Business Management System';
  else if (has('mobile', 'android')) f.need.value = 'Mobile Application';
  else if (has('web app', 'saas')) f.need.value = 'Custom Software';
  else if (has('web', 'booking', 'commerce')) f.need.value = 'Website Development';
  else if (has('app')) f.need.value = 'Mobile Application';
  else if (has('custom', 'pos', 'software')) f.need.value = 'Custom Software';
  const about = q.get('solutionName') || q.get('idea');
  if (about) { $('ideaBannerText').textContent = about; $('ideaBanner').hidden = false; }

  const okEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), okPhone = v => { const n = v.replace(/\D/g, '').length; return n >= 7 && n <= 16; };
  const mark = (el, text) => { const e = $(el.id + 'Err'); e.textContent = text || ''; e.hidden = !text; el.toggleAttribute('aria-invalid', !!text); if (text) el.setAttribute('aria-invalid', 'true'); return !text; };
  const rules = {
    problem: () => mark(f.problem, f.problem.value.trim().length < 10 && 'Add a little more detail, at least 10 characters.'),
    name: () => mark(f.name, f.name.value.trim().length < 2 && 'Add your name.'),
    phone: () => { const v = f.phone.value.trim(); return mark(f.phone, v ? !okPhone(v) && 'Check this number. It should have 7 to 16 digits.' : !f.email.value.trim() && 'Add a phone number or an email address.'); },
    email: () => { const v = f.email.value.trim(); return mark(f.email, v && !okEmail(v) && 'Check this address. It should look like name@example.com.'); },
  };
  Object.keys(rules).forEach(k => { f[k].addEventListener('change', rules[k]); f[k].addEventListener('input', () => f[k].hasAttribute('aria-invalid') && rules[k]()); });
  f.email.addEventListener('change', () => f.phone.hasAttribute('aria-invalid') && rules.phone());

  const brief = d => 'https://wa.me/917017936338?text=' + encodeURIComponent(`Hi FIXIA! I am ${d.name}${d.business !== 'Unspecified' ? ' from ' + d.business : ''}. ${d.problem}`.slice(0, 1500));

  form.addEventListener('submit', async e => {
    e.preventDefault(); $('formError').hidden = true;
    const bad = Object.keys(rules).filter(k => !rules[k]());
    if (bad.length) { f[bad[0]].focus(); return; }
    const btn = $('contactSubmitBtn'), label = btn.textContent;
    const data = { name: f.name.value.trim(), business: f.biz.value.trim() || 'Unspecified', whatsapp: f.phone.value.trim(), email: f.email.value.trim(), focus: f.need.value, problem: f.problem.value.trim(), website_hp: $('websiteHp').value, source: q.get('solutionName') ? 'solution_builder' : q.get('idea') ? 'idea_blueprint' : 'contact_page' };
    btn.disabled = true; btn.textContent = 'Sending';
    try {
      const res = await fetch('/api/inquiry', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.ok) throw Object.assign(new Error(out.error || ''), { status: res.status });
      window.fixiaAnalytics?.track('inquiry_submitted', { inquiryId: out.id });
      const list = $('formSummaryBody'); list.textContent = '';
      [['Reference', out.id], ['Name', data.name], ['Reply to', [data.whatsapp, data.email].filter(Boolean).join(', ')], ['Details', data.problem]].forEach(([a, b]) => {
        const row = document.createElement('div'), t = document.createElement('dt'), d = document.createElement('dd'); t.textContent = a; d.textContent = b; row.append(t, d); list.append(row);
      });
      form.hidden = true; $('formSuccess').hidden = false; $('formSuccess').focus();
    } catch (err) {
      $('formErrorText').textContent = err.status === 400 || err.status === 429 ? err.message : 'We could not save your details. Nothing is lost: your message is still here, and you can send it on WhatsApp instead.';
      $('formErrorWa').href = brief(data); $('formError').hidden = false;
    } finally { btn.disabled = false; btn.textContent = label; }
  });
})();
