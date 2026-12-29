// The live sites the bot watches. It only opens the public page.
const SITES = [
  ['FIXIA', 'https://www.fixia.in/'],
  ['FIXIA GMS', 'https://gms.fixia.in/'],
  ['Pradeep Portal', 'https://app.pradeepclasses.in/'],
  ['Pradeep Classes', 'https://pradeepclasses.in/'],
  ['Matrix Gym', 'https://www.matrixgym.in/'],
  ['Himalayan Escape', 'https://himalaya-escape.vercel.app/'],
  ['Flexora', 'https://flexora-ivory.vercel.app/'],
  ['Balaji Properties', 'https://balajipropertiess.vercel.app/'],
  ['One Shot', 'https://oneshot-livid.vercel.app/'],
  ['Rocket 147', 'https://rocket-147.vercel.app/']
];

async function open(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(8000), headers: { 'User-Agent': 'SiteCheck/1.0' } });
  if (res.body) await res.body.cancel();
  return res.status;
}

async function checkSites() {
  return Promise.all(SITES.map(async ([name, url]) => {
    let problem = '';
    // Try twice, so one slow moment is not reported as a site being down.
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const status = await open(url);
        if (status < 400) return { name, url, ok: true };
        problem = `error ${status}`;
      } catch (err) {
        problem = err.name === 'TimeoutError' ? 'no answer in 8 seconds' : 'could not connect';
      }
    }
    return { name, url, ok: false, problem };
  }));
}

module.exports = { SITES, checkSites };
