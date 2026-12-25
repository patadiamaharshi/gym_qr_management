// Workflow 4 - Daily Owner Report (n8n Code Node)
// Computes Active, Expired, and Pending counts matching Chapter 07 & Dashboard formulas.

const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
const rows = $input.all().map(i => i.json).filter(r => r.member_id);

const active = rows.filter(r => r.expiry_date && r.expiry_date >= today);
const expired = rows.filter(r => r.expiry_date && r.expiry_date < today);
const pending = rows.filter(r => r.payment_status === 'Pending');

const names = list => list.length ? list.map(r => r.name).join(', ') : 'Koi nahi';

const text =
  'Gym report ' + today + '\n' +
  'Active members: ' + active.length + '\n' +
  'Expired memberships: ' + expired.length + ' (' + names(expired) + ')\n' +
  'Pending payments: ' + pending.length + ' (' + names(pending) + ')';

return [{
  json: {
    date: today,
    active: active.length,
    expired: expired.length,
    pending: pending.length,
    text
  }
}];
