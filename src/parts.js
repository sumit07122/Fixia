const img = (id, kind, n, { alt = '', cls = '', sizes = '100vw', lazy = true } = {}) => {
  const base = `/assets/projects/${id}-${kind}${n}`, load = lazy ? 'loading="lazy" decoding="async"' : 'fetchpriority="high"';
  return kind === 'd' ? `<img class="${cls}" src="${base}-1440.webp" srcset="${base}-720.webp 720w, ${base}-1440.webp 1440w" sizes="${sizes}" width="1440" height="900" alt="${alt}" ${load}>` : `<img class="${cls}" src="${base}-480.webp" width="480" height="1039" alt="${alt}" ${load}>`;
};
// Laptop and phone with the real site inside. The page scrolls within them (js/site.js).
const rig = (p, eager) => {
  const one = p.id === 'oneshot', load = eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"', base = `/assets/projects/${p.id}`;
  const wide = one ? img(p.id, 'd', 1, { alt: `${p.name} on a laptop`, sizes: '60vw', lazy: !eager }) : `<img src="${base}-long-d-1440.webp" srcset="${base}-long-d-800.webp 800w, ${base}-long-d-1440.webp 1440w" sizes="60vw" alt="${p.name} on a laptop" ${load}>`;
  const tall = one ? img(p.id, 'm', 1, { alt: `${p.name} on a phone`, lazy: !eager }) : `<img src="${base}-long-m-620.webp" alt="${p.name} on a phone" ${load}>`;
  return `<div class="rig"><div class="lap"><div class="lid"><div class="scr">${wide}</div></div><div class="foot2"></div></div><div class="hand"><div class="scr">${tall}</div></div></div>`;
};
const scene = (p, { tag = 'h3', self = false } = {}) => `<article class="scene" style="--g:${p.ground};--t:${p.ink}"><div class="st"><div class="tt"><${tag}>${p.name}</${tag}></div><div class="copy"><p class="say2"><span class="kind">${p.kind}.</span> ${p.line}</p>${self ? '' : `<div class="low"><a class="btn" href="/work/${p.id}" aria-label="See the project: ${p.name}">See the project</a><a class="link bf-live-pill" href="${p.url}" target="_blank" rel="noopener" aria-label="Open ${p.name} live">Open it live</a></div>`}${self ? `<div class="low"><a class="btn bf-live-pill" href="${p.url}" target="_blank" rel="noopener">Open the live site</a></div>` : ''}</div>${rig(p, self)}</div></article>`;
const scenes = (list, tag) => list.map(p => scene(p, { tag })).join('');
const fan = () => `<div class="fan" data-rise role="img" aria-label="Three screens from the FIXIA GMS app: renewals, member app and today">${['renewals', 'member', 'today'].map(f => `<img src="/assets/products/gym-${f}.webp" width="560" height="1098" alt="" loading="lazy" decoding="async">`).join('')}</div>`;
const facts = list => `<dl class="facts">${list.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
const accordion = list => list.map(([q, a]) => `<details><summary>${q}</summary><div><p>${a}</p></div></details>`).join('');
const phones = (list, five) => `<div class="phones${five ? ' five' : ''}" tabindex="0" role="group" aria-label="Screens from FIXIA GMS">${list.map(([f, a, b]) => `<figure><img src="/assets/products/gym-${f}.webp" width="560" height="1098" alt="${a} screen: ${b.toLowerCase()}" loading="lazy" decoding="async"><figcaption>${a}</figcaption></figure>`).join('')}</div>`;
const ideaCards = list => `<div class="ideas" tabindex="0" role="group" aria-label="Software ideas">${list.map(c => `<a class="ic" href="/ideas?industry=${c.slug}&amp;idea=${c.idea}"><div class="mini ${c.tone || ''}" aria-hidden="true">${c.mini}</div><div class="txt"><span class="dim">${c.who}</span><h3>${c.name}</h3><p>${c.line}</p></div></a>`).join('')}</div>`;
module.exports = { img, scene, scenes, fan, facts, accordion, phones, ideaCards };
