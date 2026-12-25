// Workflow 3A - Razorpay Webhook Signature Verification (HMAC SHA256 using Raw Body)
// Enable "Raw Body" in the Webhook node Options before running this verification.
// Compares the computed HMAC SHA256 hex digest with the `x-razorpay-signature` header.

const crypto = require('crypto');

const webhookSecret = $env.RAZORPAY_WEBHOOK_SECRET || 'REPLACE_WITH_RAZORPAY_WEBHOOK_SECRET';
const item = $input.first();
const headers = item.json.headers || {};
const receivedSignature = headers['x-razorpay-signature'] || headers['X-Razorpay-Signature'] || '';

// n8n stores raw body as Buffer in binary.data when Raw Body option is enabled,
// or as string in json.rawBody depending on version.
let rawBody = '';
if (typeof item.json.rawBody === 'string') {
  rawBody = item.json.rawBody;
} else if (item.binary && item.binary.data && item.binary.data.data) {
  rawBody = Buffer.from(item.binary.data.data, 'base64').toString('utf8');
} else {
  rawBody = JSON.stringify(item.json.body || {});
}

const expectedSignature = crypto
  .createHmac('sha256', webhookSecret)
  .update(rawBody)
  .digest('hex');

const a = Buffer.from(expectedSignature, 'utf8');
const b = Buffer.from(String(receivedSignature), 'utf8');
const isValid = a.length === b.length && crypto.timingSafeEqual(a, b);

return [{
  json: {
    ...item.json,
    signature_valid: isValid,
    expected_signature_preview: expectedSignature.slice(0, 8) + '...'
  }
}];
