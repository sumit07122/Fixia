// Morning summary, started once a day by Vercel Cron.
const { query } = require('./_lib/db');
const { MENU, esc, send } = require('./_lib/telegram');
const { checkSites } = require('./_lib/sites');

module.exports = async function handler(req, res) {
  const end = (code) => { res.statusCode = code; res.end(); };
  if (!process.env.CRON_SECRET || req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) return end(401);

  const [leads, sites] = await Promise.allSettled([
    query("select count(*) filter (where status = 'new')::int as waiting, count(*) filter (where created_at > now() - interval '24 hours')::int as fresh, extract(day from now() - min(created_at) filter (where status = 'new'))::int as oldest from inquiries"),
    checkSites()
  ]);

  const lines = ['<b>Good morning</b>'];
  if (leads.status === 'fulfilled') {
    const { waiting = 0, fresh = 0, oldest = 0 } = leads.value[0] || {};
    lines.push(`New in the last 24 hours: ${fresh}`, waiting ? `Waiting for a reply: ${waiting}${oldest >= 1 ? `. The oldest has waited ${oldest} ${oldest === 1 ? 'day' : 'days'}` : ''}` : 'Nobody is waiting for a reply.');
  } else lines.push('I could not read your enquiries. The database may need a look.');

  if (sites.status === 'fulfilled') {
    const down = sites.value.filter((s) => !s.ok);
    lines.push(down.length ? `Not opening: ${down.map((s) => `${esc(s.name)} (${s.problem})`).join(', ')}` : `All ${sites.value.length} sites are up.`);
  }
  const sent = await send(lines.join('\n'), { reply_markup: MENU });
  return end(sent.ok ? 200 : 502);
};
