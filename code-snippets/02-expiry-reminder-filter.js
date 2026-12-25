// Workflow 2 - Expiry Reminder Filter (n8n Code Node, mode: "Run Once for All Items")
// Sends only to members whose expiry is 3 days away or today (REMIND_DAYS = [3, 0]),
// who have NOT already been reminded today, who have valid phone & expiry_date,
// AND who gave WhatsApp opt-in consent (Chapter 05 & Chapter 08).

const REMIND_DAYS = [3, 0]; // expiry se kitne din pehle reminder bhejna hai
const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

function toUtc(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

return $input.all().filter(item => {
  const r = item.json;
  if (!r.expiry_date || !r.phone) return false;

  // Enforce opt-in consent if the whatsapp_consent column is present
  if (r.whatsapp_consent !== undefined && String(r.whatsapp_consent).trim() !== '') {
    const consent = String(r.whatsapp_consent).trim().toLowerCase();
    if (consent !== 'yes' && consent !== 'true') return false;
  }

  // Skip if reminder was already sent today
  if (String(r.last_reminder_date || '').trim() === today) return false;

  const daysLeft = Math.round((toUtc(String(r.expiry_date).slice(0, 10)) - toUtc(today)) / 86400000);
  return REMIND_DAYS.includes(daysLeft);
});
