const pic = (p, lazy = true) => `<div class="pic"><div class="cut"><img class="big" src="/assets/projects/${p.id}-desktop.webp" width="1440" height="900" alt="" ${lazy ? 'loading="lazy"' : ''}></div><img class="small" src="/assets/projects/${p.id}-mobile.webp" width="480" height="1028" alt="" loading="lazy"></div>`;
const jobs = list => `<div class="jobs">${list.map(p => `<a class="job" href="/work/${p.id}">${pic(p)}<div class="cap"><h3>${p.name}</h3><p><span class="dim">${p.kind}</span><br>${p.line}</p></div></a>`).join('')}</div>`;
const facts = (list, tag = 'dl') => `<dl class="facts">${list.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
const accordion = list => list.map(([q, a]) => `<details><summary>${q}</summary><div><p>${a}</p></div></details>`).join('');
module.exports = { pic, jobs, facts, accordion };
