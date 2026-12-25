/**
 * Automated verification suite for n8n Gym Manager Automation.
 * Executes the ACTUAL copy-paste snippets in code-snippets/ and validates all
 * workflow JSONs and Google Sheet CSVs against every edge case in Chapter 08.
 */

const assert = require('assert');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

function runSnippet(relPath, inputItems, extraGlobals = {}) {
  const code = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  const $input = {
    all: () => inputItems.map(json => (json && json.json ? json : { json })),
    first: () => (inputItems[0] && inputItems[0].json ? inputItems[0] : { json: inputItems[0] })
  };
  const fn = new Function('$input', '$', '$env', 'require', code);
  return fn(
    $input,
    extraGlobals.$ || (() => ({ first: () => ({ json: {} }) })),
    extraGlobals.$env || {},
    require
  );
}

let passed = 0;
function test(name, fn) {
  fn();
  console.log('  PASS:', name);
  passed++;
}

console.log('\n=== Running n8n Gym Manager Automation Tests ===\n');

// 1. Validate all 7 workflow JSON files
test('All 7 n8n workflow JSONs parse cleanly and have required metadata', () => {
  const wfDir = path.join(ROOT, 'workflows');
  const files = fs.readdirSync(wfDir).filter(f => f.endsWith('.json')).sort();
  assert.strictEqual(files.length, 7, `Expected 7 workflow JSONs, got ${files.length}`);
  for (const file of files) {
    const wf = JSON.parse(fs.readFileSync(path.join(wfDir, file), 'utf8'));
    assert.ok(wf.name, `${file} missing name`);
    assert.ok(Array.isArray(wf.nodes) && wf.nodes.length >= 2, `${file} needs nodes`);
    assert.ok(wf.connections && typeof wf.connections === 'object', `${file} missing connections`);
    assert.strictEqual(wf.settings.timezone, 'Asia/Kolkata', `${file} must use Asia/Kolkata timezone`);
    if (file !== '05-error-alert.json') {
      assert.ok(wf.settings.errorWorkflow, `${file} must reference errorWorkflow`);
    }
    // Check all node references in connections exist
    const nodeNames = new Set(wf.nodes.map(n => n.name));
    for (const [src, conn] of Object.entries(wf.connections)) {
      assert.ok(nodeNames.has(src), `${file}: connection source "${src}" missing`);
      for (const outputs of conn.main || []) {
        for (const edge of outputs || []) {
          assert.ok(nodeNames.has(edge.node), `${file}: connection target "${edge.node}" missing`);
        }
      }
    }
  }
});

// 2. Workflow 2 WhatsApp node has continueOnFail: true
test('Workflow 2 WhatsApp node enables continueOnFail (Ch 08)', () => {
  const wf2 = JSON.parse(fs.readFileSync(path.join(ROOT, 'workflows/02-expiry-reminder.json'), 'utf8'));
  const wa = wf2.nodes.find(n => n.type === 'n8n-nodes-base.whatsApp');
  assert.ok(wa && wa.continueOnFail === true, 'WF2 WhatsApp node must have continueOnFail: true');
});

// 3. Workflow 3A Webhook has rawBody: true
test('Workflow 3A Razorpay Webhook enables rawBody: true (Ch 06)', () => {
  const wf3a = JSON.parse(fs.readFileSync(path.join(ROOT, 'workflows/03a-payment-update-razorpay.json'), 'utf8'));
  const wh = wf3a.nodes.find(n => n.type === 'n8n-nodes-base.webhook');
  assert.ok(wh && wh.parameters.options && wh.parameters.options.rawBody === true, 'WF3A Webhook must have rawBody: true');
});

// 4. Workflow 1: Month-end rollover (31 Jan + 1 month = 28 Feb / 29 Feb leap year)
test('WF1 addMonths handles 31 Jan non-leap & leap year, plus phone cleaning & consent', () => {
  const out = runSnippet('code-snippets/01-member-entry.js', [
    { Name: 'Test Non-Leap', Phone: '+91 98765-43210', Plan: 'Monthly', Fee: 1200, 'Start Date': '2026-01-31', 'Mujhe WhatsApp par membership updates chahiye': 'Yes' },
    { Name: 'Test Leap', Phone: '9876543211', Plan: 'Monthly', Fee: 1200, 'Start Date': '2024-01-31', 'Mujhe WhatsApp par membership updates chahiye': 'No' },
    { Name: 'Test Yearly', Phone: '98765 43212', Plan: 'Yearly', Fee: 9999, 'Start Date': '2026-11-15', 'Mujhe WhatsApp par membership updates chahiye': true }
  ]);
  assert.strictEqual(out[0].json.phone, '919876543210');
  assert.strictEqual(out[0].json.expiry_date, '2026-02-28');
  assert.strictEqual(out[0].json.payment_status, 'Pending');
  assert.strictEqual(out[0].json.whatsapp_consent, 'Yes');

  assert.strictEqual(out[1].json.phone, '919876543211');
  assert.strictEqual(out[1].json.expiry_date, '2024-02-29');
  assert.strictEqual(out[1].json.whatsapp_consent, 'No');

  assert.strictEqual(out[2].json.plan_months, 12);
  assert.strictEqual(out[2].json.expiry_date, '2027-11-15');
  assert.strictEqual(out[2].json.whatsapp_consent, 'Yes');
});

// 5. Workflow 2: Reminder filter edge cases
test('WF2 filters [3, 0] days, skips blank phone, no consent, and already reminded today', () => {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
  const addDays = (iso, d) => {
    const [y, m, day] = iso.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, day + d)).toISOString().slice(0, 10);
  };
  const rows = [
    { member_id: '1', name: 'Due 3d', phone: '919000000001', expiry_date: addDays(today, 3), last_reminder_date: '', whatsapp_consent: 'Yes' },
    { member_id: '2', name: 'Due Today', phone: '919000000002', expiry_date: today, last_reminder_date: '', whatsapp_consent: 'Yes' },
    { member_id: '3', name: 'Already Reminded', phone: '919000000003', expiry_date: today, last_reminder_date: today, whatsapp_consent: 'Yes' },
    { member_id: '4', name: 'No Consent', phone: '919000000004', expiry_date: addDays(today, 3), last_reminder_date: '', whatsapp_consent: 'No' },
    { member_id: '5', name: 'Blank Phone', phone: '', expiry_date: addDays(today, 3), last_reminder_date: '', whatsapp_consent: 'Yes' },
    { member_id: '6', name: 'Blank Expiry', phone: '919000000006', expiry_date: '', last_reminder_date: '', whatsapp_consent: 'Yes' },
    { member_id: '7', name: 'Due 10d', phone: '919000000007', expiry_date: addDays(today, 10), last_reminder_date: '', whatsapp_consent: 'Yes' }
  ];
  const matched = runSnippet('code-snippets/02-expiry-reminder-filter.js', rows);
  assert.deepStrictEqual(matched.map(m => m.json.member_id), ['1', '2']);
});

// 6. Workflow 3A: Razorpay HMAC signature verify
test('WF3A verifies valid HMAC SHA256 signature and rejects tampered payload', () => {
  const secret = 'test_webhook_secret_123';
  const rawBody = JSON.stringify({ event: 'payment_link.paid', payload: { payment_link: { entity: { id: 'plink_1', reference_id: 'GYM-001', amount_paid: 120000 } } } });
  const validSig = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');

  const ok = runSnippet('code-snippets/03c-verify-razorpay-signature.js', [
    { headers: { 'x-razorpay-signature': validSig }, rawBody }
  ], { $env: { RAZORPAY_WEBHOOK_SECRET: secret } });
  assert.strictEqual(ok[0].json.signature_valid, true);

  const bad = runSnippet('code-snippets/03c-verify-razorpay-signature.js', [
    { headers: { 'x-razorpay-signature': '0000deadbeef' }, rawBody }
  ], { $env: { RAZORPAY_WEBHOOK_SECRET: secret } });
  assert.strictEqual(bad[0].json.signature_valid, false);
});

// 7. Workflow 3A: Extract Payment (paise -> INR)
test('WF3A extracts member_id, link_id, and converts paise to INR', () => {
  const out = runSnippet('code-snippets/03a-extract-payment.js', [
    { body: { event: 'payment_link.paid', payload: { payment_link: { entity: { id: 'plink_99', reference_id: 'GYM-123', amount_paid: 300000 } } } } }
  ]);
  assert.deepStrictEqual(out[0].json, { event: 'payment_link.paid', member_id: 'GYM-123', link_id: 'plink_99', amount_paid: 3000 });
});

// 8. Workflow 3B: Compute payment (first payment, active renewal, expired renewal, duplicate retry)
test('WF3 compute handles first payment, active renewal, expired renewal, and duplicate retry', () => {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
  const addDays = (iso, d) => {
    const [y, m, day] = iso.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, day + d)).toISOString().slice(0, 10);
  };
  const makePay = (link_id) => () => ({ first: () => ({ json: { link_id } }) });

  // First payment: keeps expiry_date
  const firstRes = runSnippet('code-snippets/03b-compute-payment.js', [
    { member_id: 'GYM-1', plan_months: 1, expiry_date: addDays(today, 25), last_payment_date: '', last_payment_ref: '' }
  ], { $: makePay('plink_first') });
  assert.strictEqual(firstRes[0].json.payment_status, 'Paid');
  assert.strictEqual(firstRes[0].json.expiry_date, addDays(today, 25));

  // Duplicate retry: returns []
  const dupRes = runSnippet('code-snippets/03b-compute-payment.js', [
    { member_id: 'GYM-1', plan_months: 1, expiry_date: addDays(today, 25), last_payment_date: today, last_payment_ref: 'plink_first' }
  ], { $: makePay('plink_first') });
  assert.deepStrictEqual(dupRes, []);

  // Expired member renewal: extends from today (NOT old expired date)
  const expRes = runSnippet('code-snippets/03b-compute-payment.js', [
    { member_id: 'GYM-2', plan_months: 1, expiry_date: '2025-01-01', last_payment_date: '2024-12-01', last_payment_ref: 'plink_old' }
  ], { $: makePay('plink_new') });
  assert.ok(expRes[0].json.expiry_date > today, 'Expired renewal must extend from today');

  // Active member early renewal: extends from existing expiry_date
  const futureExp = addDays(today, 15);
  const actRes = runSnippet('code-snippets/03b-compute-payment.js', [
    { member_id: 'GYM-3', plan_months: 1, expiry_date: futureExp, last_payment_date: addDays(today, -15), last_payment_ref: 'plink_old' }
  ], { $: makePay('plink_renew') });
  assert.ok(actRes[0].json.expiry_date > futureExp, 'Active renewal must extend past current expiry');
});

// 9. Workflow 4: Daily report counts match manual counts
test('WF4 Daily Report counts match manual counts and lists member names', () => {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
  const rows = [
    { member_id: 'A', name: 'Active Paid', expiry_date: today, payment_status: 'Paid' },
    { member_id: 'B', name: 'Expired Pending', expiry_date: '2025-01-01', payment_status: 'Pending' },
    { member_id: '', name: 'Blank Ignored', expiry_date: '2025-01-01', payment_status: 'Pending' }
  ];
  const out = runSnippet('code-snippets/04-daily-report.js', rows);
  assert.strictEqual(out[0].json.active, 1);
  assert.strictEqual(out[0].json.expired, 1);
  assert.strictEqual(out[0].json.pending, 1);
  assert.ok(out[0].json.text.includes('Expired Pending'));
});

// 10. CSV files check (headers match exact guide columns)
test('Google Sheet CSVs contain exact required column headers', () => {
  const c12 = fs.readFileSync(path.join(ROOT, 'google-sheet/members-sample-3-rows.csv'), 'utf8').split(/\r?\n/)[0];
  assert.strictEqual(
    c12,
    'member_id,name,phone,plan,plan_months,fee,start_date,expiry_date,payment_status,last_payment_date,last_reminder_date,last_payment_ref'
  );
  const c13 = fs.readFileSync(path.join(ROOT, 'google-sheet/members-dummy-gym-10-rows.csv'), 'utf8').split(/\r?\n/)[0];
  assert.strictEqual(
    c13,
    'member_id,name,phone,plan,plan_months,fee,start_date,expiry_date,payment_status,last_payment_date,last_reminder_date,last_payment_ref,whatsapp_consent'
  );
});

console.log(`\nALL ${passed} TESTS PASSED!\n`);
