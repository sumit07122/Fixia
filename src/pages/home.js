const { site, services, projects, gym, concepts } = require('../data'), { form, end } = require('../layout'), { plates, phones, ideaCards } = require('../parts');
const wonky = t => [...t].map((c, i) => `<span class="c" style="--w:${[58, 146, 74, 100, 150][i % 5]}%;--r:${[-7, 6, -4, 5, 0][i % 5]}deg">${c}</span>`).join('');
const steps = [['Talk', 'Tell us what’s broken. One short call, plain words.'], ['See', 'Get the plan, the screens and a fixed price before we build.'], ['Try', 'Open a new link every week and tell us what to change.'], ['Own', 'We launch it and hand over the code. It’s yours.']];
module.exports = [{
  path: '/', title: 'FIXIA | Your business has bugs. We fix them.', scripts: ['/js/home.js'],
  description: 'FIXIA is an independent technology studio. We design and build websites, business software, SaaS platforms, AI tools and automation.',
  ld: [{ '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'FIXIA', url: site.url, logo: site.url + '/logo/fixia-icon.svg', image: site.url + '/assets/share.png', telephone: '+' + site.phone, email: site.email, sameAs: [site.instagram], areaServed: 'IN' }],
  body: `
<section class="boot dark" id="boot"><h1 class="sr">Your business has bugs. We fix them.</h1>
  <div class="lay a"><p class="shout" aria-hidden="true"><span>Your business</span><span>has ${wonky('bugs.')}</span></p>
    <div class="foot"><p class="lede">We fix them. FIXIA builds websites, apps, software and AI for businesses that are done with the mess.</p><div class="acts"><button type="button" class="btn" id="squash">Squash the bug</button><a class="btn alt" href="/contact">Start a project</a></div></div></div>
  <div class="lay b fire" id="flood"><p class="shout" aria-hidden="true"><span>We fix</span><span>them.</span></p>
    <div class="foot"><p class="lede">Websites, apps, software and AI. Fixed price, weekly progress, and the code is yours.</p><div class="acts"><a class="btn" href="/contact">Start a project</a><a class="btn alt" href="#work">See the work</a></div></div></div>
  ${form('bug', 'data-from="scatter" data-zoom="3" data-x="0.42" data-y="-0.14"')}
</section>

<section class="sec dark" id="work"><div class="head"><h2 class="d1">Already fixed</h2><p class="lede dim">Real projects for real businesses. All of them are live.</p></div>
  ${plates(projects.slice(0, 5))}<p style="margin-top:clamp(40px,5vw,80px)"><a class="btn" href="/work">See all seven projects</a></p></section>

<section class="sec"><div class="mess"><div class="txt"><h2 class="d1">Same business. Less mess.</h2><p class="lede dim">Pick a business, then switch between before and after.</p><div class="toggle" role="group" aria-label="Before or after"><button type="button" id="tBefore" aria-pressed="false">Before</button><button type="button" id="tAfter" aria-pressed="true">After</button></div><div class="chips" id="pick" role="group" aria-label="Choose a business"></div></div>
  <div class="desk" id="desk"><div class="app" id="app"><div class="top"><b id="biz"></b><span class="count"><i></i><span id="left"></span></span></div><div id="rows"></div></div></div></div></section>

<section class="sec dark"><div class="prod"><div class="stack"><p class="tag">Our own product</p><h2 class="d2">Run your gym. Not the paperwork.</h2><p class="lede dim">${gym.name} keeps members, fees, renewals and attendance in one simple app. From ₹999 a month, free for 8 days.</p>
  <div class="acts"><a class="btn" href="${gym.trial}" target="_blank" rel="noopener">Start a free trial</a><a class="btn alt" href="/products">See the product</a></div></div>${phones(gym.screens.slice(0, 3))}</div></section>

<section class="sec"><div class="head"><h2 class="d1">Fresh ideas</h2><p class="lede dim">Things we would love to build next. Sample screens, not finished products.</p></div>
  ${ideaCards(concepts)}<p style="margin-top:clamp(32px,4vw,64px)"><a class="btn" href="/ideas">Browse all 112 ideas</a></p></section>

<section class="sec dark"><div class="head"><h2 class="d1">What we fix it with</h2><p class="lede dim">Pick what sounds closest. We’ll work out the rest together.</p></div>
  <div class="show"><ul class="rows">${services.map(s => `<li><a href="/${s.slug}" data-morph="${s.form}">${s.short || s.name}<small>${s.line}</small></a></li>`).join('')}</ul>
  <div class="stick">${form('web', 'data-zoom="3"')}<p class="say lede" aria-hidden="true"></p></div></div></section>

<section class="sec"><h2 class="d1" style="margin-bottom:clamp(24px,4vw,64px)">How it goes</h2><ol class="four">${steps.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol></section>

<section class="sec grey"><div class="ask"><h2 class="d2">Can’t name the bug?</h2><p class="lede dim">Tell us what you run. We’ll show you what we could build.</p>
  <form id="homeDiscoveryForm" action="/results" method="get"><label class="sr" for="homeBizInput">What kind of business do you run?</label>
  <div class="line"><input id="homeBizInput" name="biz" required maxlength="80" autocomplete="off" placeholder="I run a gym"><button class="btn">Show ideas</button></div></form>
  <div class="chips" style="grid-column:1/-1">${['Restaurant', 'Coaching centre', 'Clinic', 'Real estate', 'Retail shop'].map(x => `<a class="chip disc-chip" data-val="${x}" href="/results?biz=${encodeURIComponent(x)}">${x}</a>`).join('')}</div></div></section>
${end()}` }];
