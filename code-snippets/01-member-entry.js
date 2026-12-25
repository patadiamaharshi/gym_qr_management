// Workflow 1 - New Member Entry (n8n Code Node, mode: "Run Once for All Items")
// Cleans phone to 91XXXXXXXXXX, maps plan to months, calculates month-end-safe expiry_date,
// generates unique member_id, sets payment_status to 'Pending', and records WhatsApp opt-in consent.

const planMonths = { 'Monthly': 1, 'Quarterly': 3, 'Half-yearly': 6, 'Yearly': 12 };

function addMonths(isoDate, months) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const total = (m - 1) + months;
  const ny = y + Math.floor(total / 12);
  const nm = total % 12;
  const lastDay = new Date(Date.UTC(ny, nm + 1, 0)).getUTCDate();
  const nd = Math.min(d, lastDay);
  return ny + '-' + String(nm + 1).padStart(2, '0') + '-' + String(nd).padStart(2, '0');
}

return $input.all().map((item, idx) => {
  const f = item.json;
  let phone = String(f['Phone'] || '').replace(/\D/g, '');
  if (phone.length === 10) phone = '91' + phone;

  const months = planMonths[f['Plan']] || 1;
  const start = String(f['Start Date'] || '').slice(0, 10);

  // Opt-in consent field from Chapter 05 / Chapter 08
  const consentRaw = f['Mujhe WhatsApp par membership updates chahiye'];
  const whatsappConsent =
    consentRaw === true ||
    consentRaw === 'Yes' ||
    consentRaw === 'yes' ||
    consentRaw === 'true' ||
    (Array.isArray(consentRaw) && consentRaw.length > 0)
      ? 'Yes'
      : 'No';

  return {
    json: {
      member_id: 'GYM-' + String(Date.now() + idx).slice(-6),
      name: String(f['Name'] || '').trim(),
      phone: phone,
      plan: f['Plan'],
      plan_months: months,
      fee: Number(f['Fee'] || 0),
      start_date: start,
      expiry_date: start ? addMonths(start, months) : '',
      payment_status: 'Pending',
      last_payment_date: '',
      last_reminder_date: '',
      last_payment_ref: '',
      whatsapp_consent: whatsappConsent
    }
  };
});
