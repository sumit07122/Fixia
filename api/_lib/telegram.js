// Telegram messages for the owner: sending, and how an enquiry looks in the chat.
const MENU = { keyboard: [['New enquiries', 'Today'], ['This week', 'Check my sites']], resize_keyboard: true, is_persistent: true };
const STATUS = { new: 'Waiting for you', contacted: 'Contacted', won: 'Won', closed: 'Closed' };

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function call(method, body) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return { ok: false, skipped: true };
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(6000)
    });
    const out = await res.json();
    if (!out.ok) console.error(`[FIXIA bot] ${method} failed: ${out.error_code} ${out.description}`);
    return out;
  } catch (err) {
    // Never log the error object: its text can contain the token.
    console.error(`[FIXIA bot] ${method} did not complete: ${err.name}`);
    return { ok: false };
  }
}

const send = (text, extra = {}) => call('sendMessage', {
  chat_id: process.env.TELEGRAM_CHAT_ID, text, parse_mode: 'HTML', link_preview_options: { is_disabled: true }, ...extra
});

// Numbers are often typed without the country code. Ten digits are treated as Indian.
function whatsappNumber(raw) {
  let digits = String(raw || '').replace(/\D/g, '').replace(/^0+/, '');
  if (digits.length === 10) digits = '91' + digits;
  return digits.length >= 11 && digits.length <= 15 ? digits : '';
}

const when = (date) => new Date(date).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });

function leadCard(lead, title) {
  const problem = String(lead.problem || '');
  const business = lead.business && lead.business !== 'Unspecified' ? `, ${esc(lead.business)}` : '';
  const text = [
    `<b>${esc(title || STATUS[lead.status] || 'Enquiry')}</b>`,
    `${esc(lead.name)}${business}`,
    lead.whatsapp && `Phone: ${esc(lead.whatsapp)}`,
    lead.email && `Email: ${esc(lead.email)}`,
    lead.focus && `Needs: ${esc(lead.focus)}`,
    `Sent: ${when(lead.created_at)}`,
    '',
    esc(problem.slice(0, 1200)) + (problem.length > 1200 ? '…' : '')
  ].filter((line, i) => line || i === 6).join('\n');

  const number = whatsappNumber(lead.whatsapp);
  const hello = `Hi ${String(lead.name || '').split(' ')[0]}, this is FIXIA. Thanks for writing to us. I read your message and would like to know a little more. When is a good time to talk?`;
  const mark = (label, status) => ({ text: label, callback_data: `s:${status}:${lead.id}` });
  const status = lead.status || 'new';
  const rows = [];
  if (number) rows.push([{ text: 'Reply on WhatsApp', url: `https://wa.me/${number}?text=${encodeURIComponent(hello)}` }]);
  if (status === 'new') rows.push([mark('Mark contacted', 'contacted'), mark('Close', 'closed')]);
  else if (status === 'contacted') rows.push([mark('Won', 'won'), mark('Close', 'closed')]);
  else rows.push([mark('Open again', 'new')]);
  return { text, reply_markup: { inline_keyboard: rows } };
}

function notifyLead(lead) {
  if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) return Promise.resolve({ ok: false, skipped: true });
  const card = leadCard(lead, 'New enquiry');
  return send(card.text, { reply_markup: card.reply_markup });
}

module.exports = { MENU, STATUS, esc, call, send, leadCard, notifyLead, whatsappNumber };
