// The owner's Telegram assistant. Telegram calls this address for every message and button.
const crypto = require('crypto');
const { query } = require('./_lib/db');
const { MENU, STATUS, esc, call, send, leadCard } = require('./_lib/telegram');
const { checkSites } = require('./_lib/sites');

const FIELDS = 'id, created_at, name, business, email, whatsapp, focus, problem, status';
const TODAY = "date_trunc('day', now() at time zone 'Asia/Kolkata') at time zone 'Asia/Kolkata'";

const HELP = [
  '<b>What I can do</b>',
  '/new shows enquiries waiting for a reply',
  '/today shows everything that came in today',
  '/week adds up the last 7 days',
  '/find name looks up a person, business, phone or email',
  '/sites checks that your live sites open',
  '',
  'I also message you when someone writes from the website, and send a short summary each morning.'
].join('\n');

const same = (a, b) => {
  const x = Buffer.from(String(a || '')), y = Buffer.from(String(b || ''));
  return y.length > 0 && x.length === y.length && crypto.timingSafeEqual(x, y);
};

async function showLeads(rows, title, empty) {
  if (!rows.length) return send(empty, { reply_markup: MENU });
  await send(`<b>${title}: ${rows.length}</b>`, { reply_markup: MENU });
  for (const lead of rows) {
    const card = leadCard(lead);
    await send(card.text, { reply_markup: card.reply_markup });
  }
}

async function week() {
  const rows = await query("select status, count(*)::int as n from inquiries where created_at > now() - interval '7 days' group by status");
  const count = (s) => rows.find((r) => r.status === s)?.n || 0;
  const total = rows.reduce((n, r) => n + r.n, 0);
  return send([`<b>Last 7 days: ${total} ${total === 1 ? 'enquiry' : 'enquiries'}</b>`, ...Object.entries(STATUS).map(([key, label]) => `${label}: ${count(key)}`)].join('\n'), { reply_markup: MENU });
}

async function sites() {
  await send('Checking your sites. This takes a few seconds.');
  const list = await checkSites(), down = list.filter((s) => !s.ok);
  return send([down.length ? `<b>${down.length} not opening</b>` : `<b>All ${list.length} sites are up</b>`, ...down.map((s) => `${esc(s.name)}: ${s.problem}\n${s.url}`)].join('\n'), { reply_markup: MENU });
}

async function onMessage(text) {
  const [first, ...rest] = text.trim().split(/\s+/);
  const command = first.startsWith('/') ? first.slice(1).split('@')[0].toLowerCase() : { 'new enquiries': 'new', today: 'today', 'this week': 'week', 'check my sites': 'sites' }[text.trim().toLowerCase()];
  if (command === 'new') return showLeads(await query(`select ${FIELDS} from inquiries where status = 'new' order by created_at desc limit 10`), 'Waiting for a reply', 'Nobody is waiting. You are all caught up.');
  if (command === 'today') return showLeads(await query(`select ${FIELDS} from inquiries where created_at >= ${TODAY} order by created_at desc limit 10`), 'Today', 'No enquiries today yet.');
  if (command === 'week') return week();
  if (command === 'sites') return sites();
  if (command === 'find') {
    const term = rest.join(' ').slice(0, 80);
    if (term.length < 2) return send('Add a name after the command, like this: /find Ravi', { reply_markup: MENU });
    const like = '%' + term.replace(/[\\%_]/g, '\\$&') + '%';
    return showLeads(await query(`select ${FIELDS} from inquiries where name ilike $1 or business ilike $1 or email ilike $1 or whatsapp ilike $1 order by created_at desc limit 10`, [like]), 'Found', `Nothing found for ${esc(term)}.`);
  }
  return send(HELP, { reply_markup: MENU });
}

async function onButton(button) {
  const [kind, status, id] = String(button.data || '').split(':');
  if (kind !== 's' || !STATUS[status] || !/^inq_\d+_[0-9a-f]+$/.test(id || '')) return call('answerCallbackQuery', { callback_query_id: button.id });
  const [lead] = await query(`update inquiries set status = $1 where id = $2 returning ${FIELDS}`, [status, id]);
  await call('answerCallbackQuery', { callback_query_id: button.id, text: lead ? STATUS[status] : 'This enquiry is no longer saved.' });
  if (!lead) return null;
  const card = leadCard(lead);
  return call('editMessageText', { chat_id: button.message.chat.id, message_id: button.message.message_id, text: card.text, parse_mode: 'HTML', link_preview_options: { is_disabled: true }, reply_markup: card.reply_markup });
}

module.exports = async function handler(req, res) {
  const end = (code) => { res.statusCode = code; res.end(); };
  if (req.method !== 'POST') return end(405);
  if (!same(req.headers['x-telegram-bot-api-secret-token'], process.env.TELEGRAM_WEBHOOK_SECRET)) return end(401);

  const update = req.body || {}, button = update.callback_query, message = update.message;
  const chat = button ? button.message?.chat?.id : message?.chat?.id;
  const from = button ? button.from?.id : message?.from?.id;
  // Only the owner, in a private chat, gets an answer. Everyone else is ignored.
  const owner = String(process.env.TELEGRAM_CHAT_ID || '');
  if (!owner || String(chat) !== owner || String(from) !== owner) return end(200);

  try {
    if (button) await onButton(button);
    else if (typeof message.text === 'string') await onMessage(message.text);
  } catch (err) {
    console.error(`[FIXIA bot] update failed: ${err.code || err.name}`);
    await send('Something went wrong on my side. Please try again in a minute.');
  }
  return end(200);
};
