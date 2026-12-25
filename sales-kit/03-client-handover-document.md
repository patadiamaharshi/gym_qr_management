# Client Handover Document Template (Chapter 09)

Complete and hand this document over to the gym owner **before** going live.

- **Gym Name:** `[Gym Name]`
- **Owner Name & Contact:** `[Owner Name / Email / Phone]`
- **Handover Date:** `[YYYY-MM-DD]`

---

## 1. Accounts & Ownership (All Owned by Client)
| Service | Login Email / Account Owner | URL / Dashboard | Notes |
| --- | --- | --- | --- |
| Google Account (`Gym Manager` Sheet) | `[owner-google@gmail.com]` | `[Sheet URL]` | Public link sharing OFF |
| n8n (Cloud / Self-hosted VPS) | `[owner-email]` | `[https://...]` | Active plan: `[Starter / Pro / VPS]` |
| Meta Business & WhatsApp Manager | `[owner-meta-account]` | `https://business.facebook.com/` | Dedicated phone: `[+91...]` |
| Razorpay (if online payments enabled) | `[owner-razorpay]` | `https://dashboard.razorpay.com/` | Webhook secret stored securely |

## 2. Live Production URLs (NEVER Share Test URLs)
- **Workflow 1 — Gym Registration Form (Front-Desk Bookmark / QR):** `[PRODUCTION_FORM_URL]`
- **Workflow 3A — Razorpay Webhook URL:** `[PRODUCTION_WEBHOOK_URL]` (Event: `payment_link.paid`)
- **Workflow 3B — Record Payment Form (Cash/UPI):** `[PRODUCTION_PAYMENT_FORM_URL]`

## 3. Approved WhatsApp Templates
- **Expiry Reminder (`UTILITY`):** `gym_expiry_reminder` — Status: `[Approved]`
- **Daily Owner Report (`UTILITY`, optional):** `gym_owner_daily_report` — Status: `[Approved / N/A]`
- **Welcome Message (`UTILITY`, optional):** `gym_member_welcome` — Status: `[Approved / N/A]`

## 4. Workflow Status & Settings Checklist
- [ ] All workflows **published/activated**
- [ ] Timezone set to **`Asia/Kolkata`** on every workflow
- [ ] **Error Trigger workflow** (`5 - Error Alert Workflow`) linked in Settings of all production workflows
- [ ] Razorpay Webhook **HMAC SHA256 signature verification** active
- [ ] Plain text formatting verified on date columns (`G, H, J, K`)
- [ ] 30-minute owner & front-desk training completed
- [ ] Free bug-fix support period confirmed: `[X]` days ending `[YYYY-MM-DD]`
- [ ] Client has confirmed receipt of all passwords and API keys securely (never sent over plain public links)
