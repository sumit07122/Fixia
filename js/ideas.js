/* Ideas library: industries, filters and idea details */
(() => {
  const $ = id => document.getElementById(id), data = window.INDUSTRIES_DATA || [];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const go = el => el.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  const sheet = $('ideaDetailModal'), view = $('industryView'), list = $('ideasContainer');
  let current = null, tier = 'all';

  function industries(query = '') {
    const q = query.toLowerCase().trim(), hit = s => s.toLowerCase().includes(q);
    const found = data.filter(d => !q || hit(d.name) || hit(d.shortDesc) || d.ideas.some(i => hit(i.title) || hit(i.oneLiner)));
    $('industriesGrid').innerHTML = found.length
      ? found.map(d => `<button type="button" data-slug="${esc(d.slug)}"><b>${esc(d.name)}</b><span class="dim">${esc(d.shortDesc)}</span><span class="mono">${d.ideas.length} ideas</span></button>`).join('')
      : `<p class="lede" style="padding:32px 0">Nothing matches “${esc(query)}”. <a class="link" href="#discovery">Describe your business instead</a></p>`;
  }
  function select(slug, scroll = true) {
    current = data.find(d => d.slug === slug || d.id === slug); if (!current) return;
    $('indViewTitle').textContent = current.name; $('indViewTagline').textContent = current.tagline || current.shortDesc;
    const n = t => current.ideas.filter(i => i.tier === t).length;
    $('badgeAll').textContent = current.ideas.length; $('badgeEssential').textContent = n('essential'); $('badgeGrowth').textContent = n('growth'); $('badgeNextGen').textContent = n('next-gen');
    filter('all'); view.hidden = false; history.replaceState(null, '', '#' + current.slug);
    if (scroll) { go(view); view.focus({ preventScroll: true }); }
  }
  function filter(t) {
    tier = t; document.querySelectorAll('#tiers button').forEach(b => b.setAttribute('aria-pressed', b.dataset.tier === t));
    list.innerHTML = current.ideas.filter(i => t === 'all' || i.tier === t).map(i => `<article class="idea"><span class="t">${esc(i.softwareType)}</span><h3 class="d4">${esc(i.title)}</h3><p>${esc(i.oneLiner)}</p><div class="bar"><button type="button" class="btn sm" data-idea="${esc(i.id)}" aria-label="See details: ${esc(i.title)}">See details</button></div></article>`).join('');
  }
  function detail(id) {
    const i = current.ideas.find(x => x.id === id); if (!i) return;
    window.fixiaAnalytics?.track('blueprint_viewed', { title: i.title, tier: i.tier });
    $('modalTypeBadge').textContent = i.softwareType; $('modalTitle').textContent = i.title; $('modalOneLiner').textContent = i.oneLiner;
    $('modalBody').innerHTML = `<h3>The problem</h3><p>${esc(i.problem)}</p><h3>How it works</h3><p>${esc(i.howItWorks)}</p><h3>What it includes</h3><ul class="ticks">${i.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul><h3>Who uses it</h3><p>${i.whoUses.map(esc).join(', ')}</p><h3>How we would build it</h3><p>${esc(i.howFixiaBuilds)}</p>`;
    $('modalDiscussBtn').href = `/contact?idea=${encodeURIComponent(i.title)}&type=${encodeURIComponent(i.softwareType)}&p=${encodeURIComponent(`We run a business in ${current.name} and are interested in "${i.title}". Our main challenge: ${i.problem}`)}`;
    sheet.showModal(); sheet.scrollTop = 0;
  }
  $('industriesGrid').addEventListener('click', e => { const b = e.target.closest('button'); if (b) select(b.dataset.slug); });
  $('tiers').addEventListener('click', e => { const b = e.target.closest('button'); if (b) filter(b.dataset.tier); });
  list.addEventListener('click', e => { const b = e.target.closest('[data-idea]'); if (b) detail(b.dataset.idea); });
  $('drawerCloseBtn').addEventListener('click', () => sheet.close());
  $('industrySearchInput').addEventListener('input', e => industries(e.target.value));
  $('backToIndustriesBtn').addEventListener('click', () => { view.hidden = true; history.replaceState(null, '', location.pathname); go($('industries')); $('industrySearchInput').focus({ preventScroll: true }); });
  industries();
  const want = new URLSearchParams(location.search).get('industry') || decodeURIComponent(location.hash.slice(1));
  if (want && data.some(d => d.slug === want || d.id === want)) { select(want); const idea = new URLSearchParams(location.search).get('idea'); if (idea) detail(idea); }
})();
