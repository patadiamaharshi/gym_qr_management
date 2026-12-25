# n8n Gym Manager Automation — Complete Product Package

A ready-to-import, tested, demo-ready, and client-sellable implementation of the **ScaleRevenue.ai *n8n Gym Manager Automation — Complete Setup Guide* (Nov 2026)**, covering **every single chapter (00–10)** line by line.

---

## Chapter-by-Chapter Map (Everything Covered)

| Chapter | Topic | Files in This Product |
| --- | --- | --- |
| **00–01** | Architecture & Overview | This `README.md` + interactive simulator [`demo/index.html`](demo/index.html) |
| **02** | Tools, Accounts & Pricing | Summary below + official links in [`toolkit/sources.md`](toolkit/sources.md) |
| **03** | Google Sheet Design (`Members` + `Dashboard`) | [`google-sheet/SETUP-SHEET.md`](google-sheet/SETUP-SHEET.md), [`google-sheet/dashboard-formulas.md`](google-sheet/dashboard-formulas.md), [`google-sheet/members-sample-3-rows.csv`](google-sheet/members-sample-3-rows.csv), [`google-sheet/members-dummy-gym-10-rows.csv`](google-sheet/members-dummy-gym-10-rows.csv) |
| **04** | Workflow 1 — New Member Entry (+ QR & Sheets Trigger alt.) | [`workflows/01-new-member-entry.json`](workflows/01-new-member-entry.json), [`workflows/01b-new-member-sheets-trigger.json`](workflows/01b-new-member-sheets-trigger.json), [`code-snippets/01-member-entry.js`](code-snippets/01-member-entry.js) |
| **05** | Workflow 2 — Expiry Reminder (WhatsApp Utility + Opt-in) | [`workflows/02-expiry-reminder.json`](workflows/02-expiry-reminder.json), [`code-snippets/02-expiry-reminder-filter.js`](code-snippets/02-expiry-reminder-filter.js), [`templates/whatsapp-templates.md`](templates/whatsapp-templates.md) |
| **06** | Workflow 3 — Payment Update (Razorpay HMAC + Cash/UPI Form) | [`workflows/03a-payment-update-razorpay.json`](workflows/03a-payment-update-razorpay.json), [`workflows/03b-payment-update-manual.json`](workflows/03b-payment-update-manual.json), [`code-snippets/03a-extract-payment.js`](code-snippets/03a-extract-payment.js), [`code-snippets/03b-compute-payment.js`](code-snippets/03b-compute-payment.js), [`code-snippets/03c-verify-razorpay-signature.js`](code-snippets/03c-verify-razorpay-signature.js) |
| **07** | Workflow 4 — Daily Owner Report (Email + WhatsApp) | [`workflows/04-daily-report.json`](workflows/04-daily-report.json), [`code-snippets/04-daily-report.js`](code-snippets/04-daily-report.js), [`templates/whatsapp-templates.md`](templates/whatsapp-templates.md) |
| **08** | Testing, Error Trigger & Data Privacy (DPDP Act 2023) | [`workflows/05-error-alert.json`](workflows/05-error-alert.json), [`tests/run-tests.js`](tests/run-tests.js), [`sales-kit/04-privacy-and-compliance.md`](sales-kit/04-privacy-and-compliance.md) |
| **09** | Sales Playbook, Demo Script, Proposal & Handover | [`sales-kit/01-demo-script-10min.md`](sales-kit/01-demo-script-10min.md), [`sales-kit/02-proposal-template.md`](sales-kit/02-proposal-template.md), [`sales-kit/03-client-handover-document.md`](sales-kit/03-client-handover-document.md) |
| **10** | Checklist, Quick-Ref, Mistakes, FAQs, 4-Week Plan & Sources | [`toolkit/checklist-and-quick-reference.md`](toolkit/checklist-and-quick-reference.md), [`toolkit/sources.md`](toolkit/sources.md) |

---

## Step-by-Step Deployment Guide

### Step 1: Set Up Accounts (Chapter 02)
1. Start an **n8n Cloud** 14-day trial (Starter ~€20/mo annual or €24/mo monthly, 2,500 executions/mo) OR deploy **Self-hosted Community Edition** on a VPS.
   - *Execution math:* WF2 + WF4 run once daily (~60 executions/month) + member signups/payments.
2. Create a **Google account owned by the gym owner** for the `Gym Manager` Sheet.
3. Set up **WhatsApp Business Platform (Cloud API)** (official route; avoid unofficial web wrappers to prevent number bans).
   - *Approx. India cost (as-of 2026-11-13, GST extra):* Utility ≈ ₹0.115/msg (~₹9 for 80 msgs), Marketing ≈ ₹0.86/msg (~₹70 for 80 msgs). Verify current rates on Meta's official page.
4. *(Optional)* Enable **Razorpay** for automated `payment_link.paid` webhooks — or use **Workflow 3B (Cash/UPI Record Payment Form)** instead.

### Step 2: Build the `Gym Manager` Google Sheet (Chapter 03)
Follow [`google-sheet/SETUP-SHEET.md`](google-sheet/SETUP-SHEET.md):
- Tab 1 **`Members`**: exact columns `A–L` (`member_id`, `name`, `phone`, `plan`, `plan_months`, `fee`, `start_date`, `expiry_date`, `payment_status`, `last_payment_date`, `last_reminder_date`, `last_payment_ref`) + optional `M` (`whatsapp_consent`).
- Format date columns (`G, H, J, K`) as **Plain text** (`YYYY-MM-DD`).
- Import dummy rows from [`google-sheet/members-dummy-gym-10-rows.csv`](google-sheet/members-dummy-gym-10-rows.csv) using **your own phone number** for testing.
- Tab 2 **`Dashboard`**: paste the 4 formulas from [`google-sheet/dashboard-formulas.md`](google-sheet/dashboard-formulas.md).

### Step 3: Submit Meta WhatsApp Templates (Chapters 05 & 07)
Submit the **UTILITY** templates from [`templates/whatsapp-templates.md`](templates/whatsapp-templates.md) in Meta WhatsApp Manager and wait for approval (no offers/discounts in Utility templates!).

### Step 4: Import the n8n Workflows (Chapters 04–08)
Import these JSON files into n8n (**Workflows → Import from File**), replacing the `REPLACE_WITH_*` placeholders with your credentials, Sheet ID, Phone Number ID, and email addresses:
1. **`workflows/05-error-alert.json`** — Import and **activate first**, then copy its Workflow ID.
2. **`workflows/01-new-member-entry.json`** — Front-desk registration form (or use `01b-new-member-sheets-trigger.json` if the owner types directly into Sheets).
3. **`workflows/02-expiry-reminder.json`** — Daily 9:00 AM IST reminder (has `continueOnFail: true` on WhatsApp node).
4. **`workflows/03a-payment-update-razorpay.json`** — Automated Razorpay webhook with **Raw Body HMAC SHA256 verification** and `last_payment_ref` idempotency guard — **OR** `workflows/03b-payment-update-manual.json` for Cash/UPI.
5. **`workflows/04-daily-report.json`** — Daily 8:00 AM IST owner report (Email enabled by default; optional single-line WhatsApp node disabled by default).

Link **`5 - Error Alert Workflow`** as the **Error Workflow** in Settings of Workflows 1–4, verify timezone is **`Asia/Kolkata`**, and **publish/activate** all workflows.

### Step 5: Try the Interactive Demo & Front-Desk QR Poster
Open [`demo/index.html`](demo/index.html) directly in any browser to:
- Walk through the **10-minute live demo** (KPI Dashboard, Member Entry upsert, Expiry Reminder dry-run/send, Razorpay/Cash/UPI payment update, Daily Report email/WhatsApp, Error Trigger alert).
- Generate and print a **Front-Desk QR Code Standee** pointing to your Workflow 1 **Production Form URL**.
- Track the **12-point Implementation Checklist** (saved in `localStorage`).

### Step 6: Run the Automated Edge-Case Test Suite
```bash
node tests/run-tests.js
```
Verifies all 7 workflow JSONs, `Asia/Kolkata` timezone, `continueOnFail`, `rawBody`, `31 Jan` non-leap/leap rollover, phone cleaning, opt-in consent filtering, Razorpay HMAC SHA256 verification, paise→INR conversion, idempotency on duplicate payment retries, active vs expired renewals, daily report counts, and CSV headers.

### Step 7: Sell & Hand Over (Chapter 09)
- Practice the 10-minute demo using [`sales-kit/01-demo-script-10min.md`](sales-kit/01-demo-script-10min.md).
- Customize and send [`sales-kit/02-proposal-template.md`](sales-kit/02-proposal-template.md) (realistic setup fee example: ₹10,000–₹15,000, not a guarantee).
- Transfer accounts & ownership using [`sales-kit/03-client-handover-document.md`](sales-kit/03-client-handover-document.md).
