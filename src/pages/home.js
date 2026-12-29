const { site, services, projects, gym, concepts } = require('../data'), { form, end } = require('../layout'), { scenes, fan, ideaCards } = require('../parts');
const wonky = t => [...t].map((c, i) => `<span class="c" style="--w:${[58, 146, 74, 100, 150][i % 5]}%;--r:${[-7, 6, -4, 5, 0][i % 5]}deg">${c}</span>`).join('');
const tape = (words, cls) => `<div class="tape ${cls}"><div>${Array(4).fill(words.map(w => `<span>${w}</span>`).join('')).join('')}</div></div>`;
const steps = [['Talk', 'Tell us what’s broken. One short call, plain words.'], ['See', 'Get the plan, the screens and a fixed price before we build.'], ['Try', 'Open a new link every week and tell us what to change.'], ['Own', 'We launch it and hand over the code. It’s yours.']];
module.exports = [{
  path: '/', title: 'FIXIA | Your business has bugs. We fix them.', scripts: ['/js/home.js'],
  description: 'FIXIA is an independent technology studio. We design and build websites, business software, SaaS platforms, AI tools and automation.',
  ld: [{ '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'FIXIA', url: site.url, logo: site.url + '/logo/fixia-icon.svg', image: site.url + '/assets/share.png', telephone: '+' + site.phone, email: site.email, sameAs: [site.instagram], areaServed: 'IN' }],
  body: `
<section class="boot dark" id="boot"><div class="pin"><h1 class="sr">Your business has bugs. We fix them.</h1>
  <div class="lay a"><p class="shout" aria-hidden="true"><span>Your business</span><span>has ${wonky('bugs.')}</span></p>
    <div class="foot"><p class="lede">We fix them. FIXIA builds websites, apps, software and AI for businesses that are done with the mess.</p><div class="acts"><button type="button" class="btn" id="squash">Squash the bug</button><a class="btn alt" href="/contact">Start a project</a></div></div></div>
  <div class="lay b fire" id="flood"><p class="shout" aria-hidden="true"><span>We fix</span><span>them.</span></p>
    <div class="foot"><p class="lede">Fixed price. Weekly progress. Your code.</p><div class="acts"><a class="btn" href="/contact">Start a project</a><a class="btn alt" href="#work">See the work</a></div></div></div>
  ${form('bug', 'data-from="scatter" data-zoom="3" data-x="0.42" data-y="-0.16"')}
</div></section>

<div class="tapes" aria-hidden="true">${tape(['Websites', 'Apps', 'Software', 'SaaS', 'AI', 'Automation'], 'one')}${tape(['No registers', 'No spreadsheet chaos', 'No “bhaiya, kal batata hoon”'], 'two')}</div>

<section class="sec" id="work" style="padding-bottom:clamp(40px,6vw,90px)"><div class="head" style="margin:0"><h2 class="d1">Live right now</h2><p class="lede dim">Real sites we built. Keep scrolling and look inside.</p></div></section>
${scenes(projects.slice(0, 4))}
<section class="sec dark"><div class="head" style="margin:0"><h2 class="d2">Three more where those came from</h2><p><a class="btn" href="/work">See all the work</a></p></div></section>

<section class="mess" id="mess"><div class="pin"><div class="txt"><h2 class="d1">Same business. Less mess.</h2><p class="lede dim">Scroll to clean it up.</p><div class="chips" id="pick" role="group" aria-label="Choose a business"></div></div>
  <div class="desk"><div class="app" id="app"><div class="top"><b id="biz"></b><span class="count"><i></i><span id="left"></span></span></div><div id="rows"></div></div></div></div></section>

<section class="gms"><div class="stack"><p class="kind">Our own product</p><h2 class="d2">Run your gym. Not the paperwork.</h2><p class="lede dim">${gym.name} keeps members, fees, renewals and attendance in one simple app. From ₹999 a month, free for 8 days.</p>
  <div class="acts"><a class="btn" href="${gym.trial}" target="_blank" rel="noopener">Start a free trial</a><a class="btn alt" href="/products">See the product</a></div></div>${fan()}</section>

<section class="sec"><div class="head"><h2 class="d1">Fresh ideas</h2><p class="lede dim">Things we would love to build next. Sample screens, not finished products.</p></div>
  ${ideaCards(concepts)}<p style="margin-top:clamp(32px,4vw,64px)"><a class="btn" href="/ideas">Browse all 112 ideas</a></p></section>

<section class="sec dark"><div class="head"><h2 class="d1">What we fix it with</h2><p class="lede dim">Pick what sounds closest. We’ll work out the rest together.</p></div>
  <div class="show"><ul class="rows">${services.map(s => `<li><a href="/${s.slug}" data-morph="${s.form}">${s.short || s.name}<small>${s.line}</small></a></li>`).join('')}</ul>
  <div class="stick">${form('web', 'data-zoom="3"')}<p class="say lede" aria-hidden="true"></p></div></div></section>

<section class="deck"><h2 class="sr">How it works</h2>${steps.map(([a, b], i) => `<div class="step ${['fire', 'dark', 'paper', 'fire'][i]}"><span class="n" aria-hidden="true">${i + 1}</span><h3 data-stretch>${a}</h3><p class="lede">${b}</p></div>`).join('')}</section>

<section class="sec grey"><div class="ask"><h2 class="d2">Can’t name the bug?</h2><p class="lede dim">Tell us what you run. We’ll show you what we could build.</p>
  <form id="homeDiscoveryForm" action="/results" method="get"><label class="sr" for="homeBizInput">What kind of business do you run?</label>
  <div class="line"><input id="homeBizInput" name="biz" required maxlength="80" autocomplete="off" placeholder="I run a gym"><button class="btn">Show ideas</button></div></form>
  <div class="chips" style="grid-column:1/-1">${['Restaurant', 'Coaching centre', 'Clinic', 'Real estate', 'Retail shop'].map(x => `<a class="chip disc-chip" data-val="${x}" href="/results?biz=${encodeURIComponent(x)}">${x}</a>`).join('')}</div></div></section>
${end()}` }];
