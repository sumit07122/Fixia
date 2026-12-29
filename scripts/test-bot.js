// Tests the enquiry bot without the network or a database.
const assert = require('assert');
Object.assign(process.env, { TELEGRAM_BOT_TOKEN: '1:test', TELEGRAM_CHAT_ID: '42', TELEGRAM_WEBHOOK_SECRET: 'hook-secret', CRON_SECRET: 'cron-secret' });

let rows = [], asked = [], sent = [], down = '';
require('../api/_lib/db').query = null;
const db = require.cache[require.resolve('../api/_lib/db')].exports;
db.query = async (text, params) => { asked.push([text, params]); return rows; };
global.fetch = async (url, options = {}) => {
  if (String(url).startsWith('https://api.telegram.org/')) { sent.push({ method: String(url).split('/').pop(), ...JSON.parse(options.body) }); return { json: async () => ({ ok: true }) }; }
  return { status: down && String(url).includes(down) ? 500 : 200 };
};
const bot = require('../api/telegram'), daily = require('../api/daily'), { leadCard, whatsappNumber, notifyLead } = require('../api/_lib/telegram');

const run = async (fn, req) => { sent = []; asked = []; const res = { end() {} }; await fn({ method: 'POST', headers: {}, ...req }, res); return res.statusCode; };
const hook = { 'x-telegram-bot-api-secret-token': 'hook-secret' };
const say = (text, id = 42) => ({ headers: hook, body: { message: { text, chat: { id }, from: { id } } } });
const lead = { id: 'inq_1_ab', created_at: '2026-12-30T00:00:00Z', name: 'A_b *<b>', business: 'Unspecified', email: 'a_b@x.in', whatsapp: '98765 43210', focus: 'Custom Software', problem: 'x < y & z', status: 'new' };

(async () => {
  assert.equal(await run(bot, { method: 'GET' }), 405);
  assert.equal(await run(bot, { body: say('/new').body }), 401, 'needs the secret');
  assert.equal(await run(bot, { headers: { 'x-telegram-bot-api-secret-token': 'wrong' } }), 401);
  assert.equal(await run(bot, say('/new', 7)), 200); assert.equal(sent.length + asked.length, 0, 'strangers get nothing');
  const group = say('/new'); group.body.message.chat.id = -100; await run(bot, group); assert.equal(sent.length, 0, 'groups get nothing');

  rows = []; await run(bot, say('/new')); assert.match(sent[0].text, /all caught up/);
  rows = [lead]; await run(bot, say('New enquiries')); assert.equal(sent.length, 2); assert.match(sent[1].text, /A_b \*&lt;b&gt;/); assert.match(sent[1].text, /x &lt; y &amp; z/);
  await run(bot, say("/find 50%_o'k")); assert.deepEqual(asked[0][1], ["%50\\%\\_o'k%"], 'search text is a parameter');
  await run(bot, say('/find')); assert.match(sent[0].text, /Add a name/);
  await run(bot, say('hello')); assert.match(sent[0].text, /What I can do/);
  rows = [{ status: 'new', n: 2 }, { status: 'won', n: 1 }]; await run(bot, say('/week')); assert.match(sent[0].text, /3 enquiries[\s\S]*Won: 1/);
  down = 'flexora'; await run(bot, say('/sites')); assert.match(sent[1].text, /1 not opening[\s\S]*Flexora: error 500/);
  down = ''; await run(bot, say('/sites')); assert.match(sent[1].text, /All 10 sites are up/);

  const press = (data, id = 42) => ({ headers: hook, body: { callback_query: { id: 'q', data, from: { id }, message: { message_id: 5, chat: { id } } } } });
  rows = [{ ...lead, status: 'contacted' }]; await run(bot, press('s:contacted:inq_1_ab')); assert.deepEqual(asked[0][1], ['contacted', 'inq_1_ab']); assert.equal(sent[1].method, 'editMessageText');
  for (const bad of ['s:hacked:inq_1_ab', "s:won:1' or 1=1", 'x']) { await run(bot, press(bad)); assert.equal(asked.length, 0, bad); }
  await run(bot, press('s:won:inq_1_ab', 7)); assert.equal(asked.length, 0, 'strangers cannot press buttons');

  assert.equal(await run(daily, { headers: {} }), 401);
  rows = [{ waiting: 2, fresh: 1, oldest: 3 }]; assert.equal(await run(daily, { headers: { authorization: 'Bearer cron-secret' } }), 200); assert.match(sent[0].text, /Waiting for a reply: 2\. The oldest has waited 3 days[\s\S]*All 10/);

  assert.equal(whatsappNumber('098765 43210'), '919876543210'); assert.equal(whatsappNumber('+91 98765-43210'), '919876543210'); assert.equal(whatsappNumber('123'), '');
  assert.equal(leadCard({ ...lead, whatsapp: '' }).reply_markup.inline_keyboard.length, 1);
  sent = []; await notifyLead(lead); assert.match(sent[0].text, /New enquiry/); assert.equal(sent[0].chat_id, '42');
  console.log('✓ enquiry bot OK');
})().catch((err) => { console.error('✗', err.message); process.exit(1); });
