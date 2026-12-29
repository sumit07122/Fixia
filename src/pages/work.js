const { projects, wa, gym } = require('../data'), { end } = require('../layout'), { scene, scenes, facts } = require('../parts');
module.exports = [{
  path: '/work', title: 'Work | FIXIA', description: 'Nine live projects by FIXIA: gym, club and institute software, booking sites, online stores, and websites for education, fitness and property.',
  body: `<section class="open dark"><div class="grid"><h1 class="d1">Open it. Try it.</h1><p class="lede">Nine projects, all live. We would rather you use the work than read claims about it.</p></div></section>
<h2 class="sr">All projects</h2>${scenes(projects)}${end('Yours could be next')}` },
...projects.map((p, i) => { const n = projects[(i + 1) % projects.length], host = new URL(p.url).host; return {
  path: '/work/' + p.id, title: `${p.name}: ${p.kind.toLowerCase()} | FIXIA`, description: p.line,
  body: `<div>${scene(p, { tag: 'h1', self: true })}
<section class="sec"><dl class="meta"><div><dt>For</dt><dd>${p.sector}</dd></div><div><dt>We made</dt><dd>${p.kind}</dd></div><div><dt>Status</dt><dd>Live</dd></div><div><dt>Visit</dt><dd><a class="bf-live-pill" href="${p.url}" target="_blank" rel="noopener">${host}</a></dd></div></dl>
<div class="split top block"><h2 class="d3">The need</h2><p class="lede">${p.need}</p></div><div class="split top block"><h2 class="d3">What we did</h2><p class="lede">${p.did}</p></div></section>
<section class="sec grey"><div class="split top"><div class="stack"><h2 class="d2">What it does</h2><div class="acts"><a class="btn bf-live-pill" href="${p.url}" target="_blank" rel="noopener">Open the live site</a></div></div>${facts(p.parts)}</div></section>
<section class="sec"><h2 class="d1">${p.id === 'fixia-gms' ? 'Run a gym? Try it free.' : 'Want one like it?'}</h2>
<div class="acts" style="margin-top:clamp(32px,4vw,60px)">${p.id === 'fixia-gms' ? `<a class="btn" href="${gym.trial}" target="_blank" rel="noopener">Start a free trial</a>` : `<a class="btn" href="/contact?p=${encodeURIComponent(`I want something like ${p.name}. `)}">Ask for something similar</a>`}<a class="btn alt" href="${wa(`I saw your ${p.name} project and want to build something similar.`)}" target="_blank" rel="noopener">Ask on WhatsApp</a></div></section></div>
<a class="next sec dark" href="/work/${n.id}"><span class="dim lede">Next project</span><span class="d1" style="display:block;margin-top:16px">${n.name}</span></a>` }; })];
