/* Idea finder: asks /api/generate-ideas and lets people combine ideas */
(() => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sheet = $('ideaDetailModal'), grid = $('ideasGrid'), picked = new Map();
  let data = null, tier = 'all', open = null, turn = 0;
  const key = i => i.id || i.title, find = id => data.ideas.find(i => key(i) === id);
  const stage = name => ['loadingStage', 'errorStage', 'resultsContainer'].forEach(s => { $(s).hidden = s !== name; });
  const url = (biz, desc) => `/results?biz=${encodeURIComponent(biz)}${desc ? '&desc=' + encodeURIComponent(desc) : ''}`;

  async function load(biz, desc) {
    if (!biz) { stage('errorStage'); return; }
    const mine = ++turn; stage('loadingStage'); picked.clear(); dock();
    try {
      const res = await fetch('/api/generate-ideas', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ business: biz, description: desc }) });
      if (!res.ok) throw new Error('ideas ' + res.status);
      const out = await res.json(); if (!Array.isArray(out.ideas) || !out.ideas.length) throw new Error('no ideas');
      if (mine === turn) render(out);
    } catch (e) { if (mine === turn) render(fallback(biz, desc)); }
  }
  function render(out) {
    data = out; stage('resultsContainer');
    $('resMainHeading').textContent = `Ideas for: ${out.business}`; document.title = `Ideas for ${out.business} | FIXIA`;
    $('resSupporting').textContent = 'Select the ones you like and we will combine them into one system.';
    $('resDescText').textContent = out.description && out.description !== 'null' ? `You told us: ${out.description}` : '';
    $('refineBizInput').value = out.business;
    const n = t => out.ideas.filter(i => i.tier === t).length;
    $('badgeAll').textContent = out.ideas.length; $('badgeEssential').textContent = n('essential'); $('badgeGrowth').textContent = n('growth'); $('badgeNextGen').textContent = n('next-gen');
    filter('all');
  }
  function filter(t) {
    tier = t; document.querySelectorAll('#tiers button').forEach(b => b.setAttribute('aria-pressed', b.dataset.tier === t));
    const list = data.ideas.filter(i => t === 'all' || i.tier === t);
    grid.innerHTML = list.length ? list.map(i => `<article class="idea"><span class="t">${esc(i.softwareType || 'Custom software')}</span><h2 class="d4">${esc(i.title)}</h2><p>${esc(i.oneLiner)}</p><div class="bar"><button type="button" class="chip" data-pick="${esc(key(i))}" aria-pressed="${picked.has(key(i))}" aria-label="Select ${esc(i.title)}">${picked.has(key(i)) ? 'Selected' : 'Select'}</button><button type="button" class="link" style="background:none;border:0" data-see="${esc(key(i))}" aria-label="See details: ${esc(i.title)}">See details</button></div></article>`).join('') : '<p class="lede" style="padding:32px 0">No ideas of this kind. Try another filter.</p>';
  }
  function toggle(id) {
    if (picked.has(id)) picked.delete(id);
    else { const i = find(id); if (!i) return; picked.set(id, i.title); window.fixiaAnalytics?.track('solution_module_selected', { title: i.title }); }
    dock();
    grid.querySelectorAll('[data-pick]').forEach(b => { const on = picked.has(b.dataset.pick); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Selected' : 'Select'; });
    if (open) $('modalToggleSelectBtn').textContent = picked.has(open) ? 'Remove this idea' : 'Select this idea';
  }
  function dock() {
    $('solutionDock').hidden = !picked.size; $('dockCount').textContent = picked.size;
    document.querySelector('main').style.paddingBottom = picked.size ? '120px' : '';
    $('dockPills').innerHTML = [...picked].map(([id, t]) => `<button type="button" class="chip" data-drop="${esc(id)}" aria-label="Remove ${esc(t)}">${esc(t)} ×</button>`).join('');
  }
  function detail(id) {
    const i = find(id); if (!i) return; open = id;
    window.fixiaAnalytics?.track('blueprint_viewed', { title: i.title, tier: i.tier });
    $('modalTypeBadge').textContent = i.softwareType || 'Custom software'; $('modalTitle').textContent = i.title; $('modalOneLiner').textContent = i.oneLiner;
    const part = (t, x) => x ? `<h3>${t}</h3>${x}` : '';
    $('modalBody').innerHTML = part('Why it could suit you', i.whyRelevant && `<p>${esc(i.whyRelevant)}</p>`) + part('The problem', i.problem && `<p>${esc(i.problem)}</p>`) + part('How it works', `<p>${esc(i.howItWorks || i.oneLiner)}</p>`) + part('What it includes', i.features?.length && `<ul class="ticks">${i.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>`) + part('Who uses it', i.whoUses?.length && `<p>${i.whoUses.map(esc).join(', ')}</p>`);
    $('modalToggleSelectBtn').textContent = picked.has(id) ? 'Remove this idea' : 'Select this idea';
    $('modalDiscussBtn').href = `/contact?biz=${encodeURIComponent(data.business)}&idea=${encodeURIComponent(i.title)}&type=${encodeURIComponent(i.softwareType || 'Custom Software')}&p=${encodeURIComponent(`We run: ${data.business}. We are interested in "${i.title}". Our challenge: ${i.problem || ''}`)}`;
    sheet.showModal(); sheet.scrollTop = 0;
  }
  grid.addEventListener('click', e => { const p = e.target.closest('[data-pick]'), s = e.target.closest('[data-see]'); if (p) toggle(p.dataset.pick); if (s) detail(s.dataset.see); });
  $('dockPills').addEventListener('click', e => { const b = e.target.closest('[data-drop]'); if (b) toggle(b.dataset.drop); });
  $('dockClearBtn').addEventListener('click', () => { picked.clear(); dock(); filter(tier); });
  $('dockBuildBtn').addEventListener('click', () => { const d = data.description && data.description !== 'null' ? data.description : ''; location.href = `/solution-builder?biz=${encodeURIComponent(data.business)}&desc=${encodeURIComponent(d)}&ideas=${encodeURIComponent([...picked.keys()].join(','))}`; });
  $('modalToggleSelectBtn').addEventListener('click', () => open && toggle(open));
  $('drawerCloseBtn').addEventListener('click', () => sheet.close()); sheet.addEventListener('close', () => { open = null; });
  $('tiers').addEventListener('click', e => { const b = e.target.closest('button'); if (b) filter(b.dataset.tier); });
  $('refineForm').addEventListener('submit', async e => { e.preventDefault(); const b = $('refineBizInput').value.trim(); if (!b) return; window.fixiaAnalytics?.track('discovery_search', { business: b, source: 'refine' }); history.pushState(null, '', url(b, '')); await load(b, ''); $('resMainHeading').focus({ preventScroll: true }); });

  const fallback = (biz, desc) => ({ business: biz, description: desc, ideas: [
    { id: 'fb-1', tier: 'essential', title: 'One place for daily records', oneLiner: 'Orders, bookings and payments in one screen instead of registers and chats.', problem: 'Records are spread across paper, chats and spreadsheets.', howItWorks: 'Staff add each order or booking once. The totals and history update for everyone.', features: ['Quick entry for staff', 'Daily totals', 'Search past records'], whoUses: ['Staff', 'Owner'], softwareType: 'Custom Software' },
    { id: 'fb-2', tier: 'growth', title: 'Bills and reminders on WhatsApp', oneLiner: 'Send bills, receipts and payment reminders automatically.', problem: 'Bills get lost and reminders depend on someone remembering.', howItWorks: 'When a sale is saved, the customer gets a bill. Unpaid bills trigger a reminder.', features: ['PDF bills', 'Payment reminders', 'Review requests'], whoUses: ['Customers', 'Cashier'], softwareType: 'Automation' },
    { id: 'fb-3', tier: 'next-gen', title: 'Online booking for customers', oneLiner: 'Customers see what is free and book it themselves.', problem: 'Busy phone lines mean missed customers.', howItWorks: 'Customers open a link, choose a time, pay an advance if needed and get a confirmation.', features: ['Live availability', 'Advance payments', 'Confirmations'], whoUses: ['Customers', 'Staff'], softwareType: 'Web App' }] });

  const start = () => { const p = new URLSearchParams(location.search); load((p.get('biz') || p.get('business') || '').trim(), (p.get('desc') || p.get('description') || '').trim()); };
  addEventListener('popstate', start); start();
})();
