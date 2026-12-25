// Workflow 3A/3B - Compute Renewal Expiry & Idempotency (n8n Code Node named "Compute")
// - Idempotent: if row.last_payment_ref === pay.link_id, returns [] so expiry never advances twice.
// - First payment (!row.last_payment_date): keeps expiry_date computed by Workflow 1.
// - Renewal payment: if currently active (expiry_date > today), extends from expiry_date;
//                    if already expired, extends from today.

function addMonths(isoDate, months) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const total = (m - 1) + months;
  const ny = y + Math.floor(total / 12);
  const nm = total % 12;
  const lastDay = new Date(Date.UTC(ny, nm + 1, 0)).getUTCDate();
  const nd = Math.min(d, lastDay);
  return ny + '-' + String(nm + 1).padStart(2, '0') + '-' + String(nd).padStart(2, '0');
}

const row = $input.first().json;
const pay = $('Extract Payment').first().json;
const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

if (row.last_payment_ref === pay.link_id) return []; // yeh payment pehle process ho chuki

const firstPayment = !row.last_payment_date;
const base = row.expiry_date > today ? row.expiry_date : today;
const newExpiry = firstPayment ? row.expiry_date : addMonths(base, Number(row.plan_months));

return [{
  json: {
    member_id: row.member_id,
    payment_status: 'Paid',
    last_payment_date: today,
    expiry_date: newExpiry,
    last_payment_ref: pay.link_id
  }
}];
