// Workflow 3A - Razorpay Extract Payment (n8n Code Node named "Extract Payment")
// Extracts event, member_id (from reference_id), link_id, and amount in INR (paise / 100).

const b = $input.first().json.body || $input.first().json;
const e = b.payload.payment_link.entity;

return [{
  json: {
    event: b.event,
    member_id: e.reference_id,
    link_id: e.id,
    amount_paid: e.amount_paid / 100 // Razorpay amount paise mein deta hai
  }
}];
