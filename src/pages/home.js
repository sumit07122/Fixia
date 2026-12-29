const { site, wa, services, projects } = require('../data'), { form, end } = require('../layout');
const { jobs } = require('../parts');
const kinetic = (t, start = 0, loose = false) => [...t].map((c, i) => c === ' ' ? ' ' : `<span class="c" style="--i:${start + i}${loose ? `;--r:${[-14, 9, -6, 12, -9, 5][i % 6]}deg` : ''}">${c}</span>`).join('');
module.exports = [{
  path: '/', title: 'FIXIA | Websites, business software, SaaS and AI',
  description: 'FIXIA is an independent technology studio. We design and build websites, business software, SaaS platforms, AI tools and automation.',
  ld: [{ '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'FIXIA', url: site.url, logo: site.url + '/logo/fixia-icon.svg', image: site.url + '/assets/share.png', telephone: '+' + site.phone, email: site.email, sameAs: [site.instagram], areaServed: 'IN' }],
  body: `
<section class="hero dark">${form('mark', 'data-from="scatter" data-scroll="1" data-zoom="3.2" data-x="-0.17"')}
  <h1 class="d1"><span class="sr">Rough idea. Working form.</span><span aria-hidden="true">${kinetic('Rough idea.', 0, true)}</span><span aria-hidden="true">${kinetic('Working', 14)}<br>${kinetic('form.', 21)}</span></h1>
  <div class="foot"><p class="lede">FIXIA is an independent technology studio. We design and build the websites, software and AI tools that businesses run on.</p>
  <div class="acts"><a class="btn" href="/contact">Start a project</a><a class="btn alt" href="/work">See the work</a></div></div>
</section>
<section class="sec state"><div class="grid"><p data-words>Good software should feel like it was always part of the business.</p>
  <div class="prose"><p>So we start with how your day works: who does what, where it slows down, what gets missed. Then we design the simplest thing that fixes it, and build it properly.</p><p>You work directly with the people making it. When it is finished, it belongs to you.</p><p><a class="link" href="/about">About the studio</a></p></div></div></section>
<section class="sec dark"><div class="head"><h2 class="d2">What we make</h2><p class="lede dim">Choose one to see it take form.</p></div>
  <div class="show"><ul class="rows">${services.map(s => `<li><a href="/${s.slug}" data-morph="${s.form}">${s.short || s.name}<small>${s.line}</small></a></li>`).join('')}</ul>
  <div class="stick">${form('web', 'data-zoom="3.3"')}<p class="say lede" aria-hidden="true"></p></div></div></section>
<section class="sec"><div class="head"><h2 class="d2">Built and running</h2><p class="lede">Real projects for real businesses. Every one is live, so open it and try it.</p></div>
  ${jobs(projects.slice(0, 4))}<p style="margin-top:clamp(56px,8vw,120px)"><a class="btn" href="/work">See all seven projects</a></p></section>
<section class="sec grey"><div class="split"><div class="stack"><p class="tag">In development</p><h2 class="d2">Our own product, for gyms</h2><p class="lede dim">We are building a management system for gyms. If you run one, tell us what it should handle and help shape the first version.</p>
  <div class="acts"><a class="btn" href="/products">See our products</a></div></div>${form('dumbbell', 'data-zoom="3.2"')}</div></section>
<section class="sec"><div class="ask"><h2 class="d2">Not sure what you need?</h2><p class="lede">Tell us what you run. We will show you software ideas that suit it.</p>
  <form id="homeDiscoveryForm" action="/results" method="get"><label class="sr" for="homeBizInput">What kind of business do you run?</label>
  <div class="line"><input id="homeBizInput" name="biz" required maxlength="80" autocomplete="off" placeholder="A gym, a clinic, a shop"><button class="btn">Show ideas</button></div></form>
  <div class="chips" style="grid-column:1/-1">${['Restaurant', 'Coaching centre', 'Clinic', 'Real estate', 'Retail shop'].map(x => `<a class="chip disc-chip" data-val="${x}" href="/results?biz=${encodeURIComponent(x)}">${x}</a>`).join('')}</div></div></section>
<section class="sec" style="padding-top:0"><div class="head"><h2 class="d2">How it takes form</h2><p><a class="link" href="/process">The full process</a></p></div>
  <ol class="steps"><li><h3>Listen</h3><div><p>A short call about your business, in plain words. No forms full of technical questions.</p></div></li><li><h3>Shape</h3><div><p>You see the plan, the screens and a fixed price before we build anything.</p></div></li><li><h3>Build</h3><div><p>You get a link every week. Try it, change your mind, tell us what is off.</p></div></li><li><h3>Hand over</h3><div><p>We launch it, train your team and give you the code.</p></div></li></ol></section>
${end()}` }];
