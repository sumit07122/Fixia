/* Solution outline: asks /api/generate-solution to combine the chosen ideas */
(() => {
  const $ = id => document.getElementById(id), modal = $('addModal');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const catalog = (window.INDUSTRIES_DATA || []).flatMap(d => d.ideas.map(i => ({ ...i, industry: d.name })));
  let biz = '', desc = '', ids = [], turn = 0;
  const stage = name => { ['loadingStage', 'emptyStage', 'solutionContainer'].forEach(s => { $(s).hidden = s !== name; }); $('solutionEnd').hidden = name !== 'solutionContainer'; };
  const read = () => { const p = new URLSearchParams(location.search); biz = (p.get('biz') || p.get('business') || '').trim(); desc = (p.get('desc') || p.get('description') || '').trim(); ids = (p.get('ideas') || '').split(',').map(x => x.trim()).filter(Boolean); };
  const back = () => biz ? `/results?biz=${encodeURIComponent(biz)}${desc ? '&desc=' + encodeURIComponent(desc) : ''}` : '/ideas';

  async function load() {
    $('emptyBackBtn').href = $('editInResultsBtn').href = back();
    if (!ids.length) { stage('emptyStage'); return; }
    const mine = ++turn; stage('loadingStage');
    try {
      const res = await fetch('/api/generate-solution', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ business: biz, description: desc, ideas: ids }) });
      if (!res.ok) throw new Error('solution ' + res.status);
      const out = await res.json(); if (mine === turn) render(out);
    } catch (e) { if (mine === turn) render(fallback()); }
  }
  const items = (id, list, fn) => { $(id).innerHTML = (list || []).map(fn).join(''); };
  const row = (a, b) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`, li = x => `<li>${esc(x)}</li>`;
  function render(d) {
    stage('solutionContainer');
    const name = d.solutionName || `${biz || 'Business'} system`, o = d.overview || {}, mods = d.modules || [], dash = d.dashboard || {}, later = d.futureExpansions || [];
    $('bpTitle').textContent = name; $('bpTagline').textContent = o.tagline || 'Your chosen ideas, connected as one system.'; $('modCount').textContent = mods.length;
    items('modChipsList', mods, m => `<button type="button" class="chip" data-drop="${esc(m.id)}" aria-label="Remove ${esc(m.title)}">${esc(m.title)} ×</button>`);
    items('archRolesList', d.userRoles, r => `<li><b>${esc(r.role)}</b>${esc(r.access || r.canDo)}</li>`); items('archModulesChips', mods, m => `<li><b>${esc(m.title)}</b></li>`);
    items('kpiRow', dash.overviewKpis, k => `<li><b>${esc(k.label)}</b>${esc(k.note)}</li>`);
    $('bpWhatItDoes').textContent = o.whatItDoes || ''; $('bpWhyTogether').textContent = o.whyModulesWorkTogether || ''; items('bpMainBenefits', o.mainBenefits, li);
    items('modulesSpecGrid', mods, m => `<article class="idea"><span class="t">${esc(m.softwareType || 'Custom software')}</span><h3 class="d4">${esc(m.title)}</h3><p>${esc(m.purpose)}</p><ul class="ticks">${(m.features || []).map(li).join('')}</ul>${m.connectsTo ? `<p><b>Connects to:</b> ${esc(m.connectsTo)}</p>` : ''}</article>`);
    items('rolesGrid', d.userRoles, r => row(r.role, r.canDo || r.access));
    items('workflowProgression', d.workflowSteps, s => `<li><h3>${esc(s.actor || 'Someone')}</h3><div><p>${esc(s.action)}</p><p class="dim">${esc(s.systemResponse)}</p></div></li>`);
    items('dashTasks', dash.pendingTasks, li); items('dashAlerts', dash.liveAlerts, li);
    $('futureSec').hidden = !later.length; items('futureGrid', later, u => row(u.title, u.rationale || u.whyAddLater || u.purpose || ''));
    const sum = `We want to build "${name}" for our ${biz || 'business'}. It includes: ${mods.map(m => m.title).join(', ')}.`;
    $('discussSolutionBtn').href = `/contact?biz=${encodeURIComponent(biz)}&solutionName=${encodeURIComponent(name)}&p=${encodeURIComponent(sum)}`;
    $('waSolutionBtn').href = 'https://wa.me/917017936338?text=' + encodeURIComponent('Hi FIXIA! ' + sum);
    window.fixiaAnalytics?.track('solution_builder_generated', { modules: mods.length });
  }
  const change = () => { history.pushState(null, '', `/solution-builder?biz=${encodeURIComponent(biz)}${desc ? '&desc=' + encodeURIComponent(desc) : ''}&ideas=${encodeURIComponent(ids.join(','))}`); load(); };
  function choices(q = '') {
    const s = q.toLowerCase().trim(), list = catalog.filter(i => !ids.includes(i.id) && (!s || [i.title, i.industry, i.oneLiner].some(t => t.toLowerCase().includes(s))));
    $('addModulesList').innerHTML = list.length ? list.slice(0, 30).map(i => `<article class="idea"><span class="t">${esc(i.industry)}</span><h3 class="d4" style="margin:0">${esc(i.title)}</h3><p>${esc(i.oneLiner)}</p><div class="bar"><button type="button" class="btn sm" data-add="${esc(i.id)}" aria-label="Add ${esc(i.title)}">Add</button></div></article>`).join('') : '<p class="lede">Nothing matches. Try another word.</p>';
  }
  $('modChipsList').addEventListener('click', e => { const b = e.target.closest('[data-drop]'); if (b) { ids = ids.filter(i => i !== b.dataset.drop); change(); } });
  $('openAddModuleBtn').addEventListener('click', () => { $('moduleSearchInput').value = ''; choices(); modal.showModal(); $('moduleSearchInput').focus(); });
  $('closeAddModalBtn').addEventListener('click', () => modal.close()); $('moduleSearchInput').addEventListener('input', e => choices(e.target.value));
  $('addModulesList').addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) { ids.push(b.dataset.add); modal.close(); change(); } });
  $('shareBtn').addEventListener('click', async () => { const b = $('shareBtn'); try { await navigator.clipboard.writeText(location.href); b.textContent = 'Link copied'; } catch (e) { b.textContent = 'Copy failed'; } setTimeout(() => { b.textContent = 'Copy link'; }, 2200); });
  addEventListener('popstate', () => { read(); load(); });

  function fallback() {
    const mods = ids.map(id => { const i = catalog.find(x => x.id === id); return i ? { id, title: i.title, softwareType: i.softwareType, purpose: i.oneLiner, features: i.features } : { id, title: id.replace(/^[a-z]+-/, '').replace(/-/g, ' '), purpose: '', features: [] }; });
    return { solutionName: `${biz || 'Business'} system`, overview: { tagline: 'Your chosen ideas, connected as one system.', whatItDoes: 'Your team enters information once, and every part of the system uses it.', whyModulesWorkTogether: 'An action in one part, like a booking, can update records and send a message in another.', mainBenefits: ['Less repeated typing', 'One current version of your records', 'You own the code and data'] }, modules: mods,
      userRoles: [{ role: 'Owner', access: 'Sees everything', canDo: 'Check totals, review activity and change settings.' }, { role: 'Staff', access: 'Sees their own work', canDo: 'Add records, serve customers and finish tasks.' }],
      workflowSteps: [{ actor: 'Customer', action: 'Books, orders or asks for something.', systemResponse: 'The system saves it and tells the right person.' }, { actor: 'Staff', action: 'Handles the request.', systemResponse: 'The status updates for everyone.' }, { actor: 'Owner', action: 'Reviews the day.', systemResponse: 'Totals and open tasks are ready.' }],
      dashboard: { overviewKpis: [{ label: 'Today', note: 'Orders, bookings and payments' }, { label: 'Open tasks', note: 'What still needs attention' }], pendingTasks: ['Confirm tomorrow’s bookings', 'Follow up on two unpaid bills'], liveAlerts: ['One item is low in stock'] }, futureExpansions: [] };
  }
  read(); load();
})();
