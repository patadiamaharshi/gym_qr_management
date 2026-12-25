# Toolkit: Checklist, Quick Reference, Mistakes, FAQs & 4-Week Plan (Chapter 10)

## Complete 12-Point Implementation Checklist
- [ ] **01** n8n Cloud trial or self-hosted Community Edition is ready.
- [ ] **02** Google Sheet has `Members` tab (12 base columns + optional `whatsapp_consent`) and `Dashboard` tab.
- [ ] **03** Date columns (`G, H, J, K`) are formatted as **Plain text** `YYYY-MM-DD`.
- [ ] **04** Workflow 1 (member entry) is tested, including duplicate phone number upsert.
- [ ] **05** WhatsApp template is approved and reminder was delivered to your test number.
- [ ] **06** Opt-in consent checkbox is present on the Registration Form.
- [ ] **07** Workflow 3 (payment update) test payment succeeded and duplicate webhook event only extends expiry once.
- [ ] **08** Razorpay Webhook **HMAC SHA256 signature verification** is active.
- [ ] **09** Workflow 4 daily report counts match manual counts exactly.
- [ ] **10** Error Trigger workflow (`5 - Error Alert Workflow`) is created and linked in Settings.
- [ ] **11** All workflows are **published/activated** with timezone **`Asia/Kolkata`**.
- [ ] **12** Client has received accounts, ownership, and the completed Handover Document.

---

## Quick-Reference Guide

| Task | n8n Node | Critical Setting |
| --- | --- | --- |
| Capture member registration | **Form Trigger** | Bookmark **Production URL** at front desk (or print QR code) |
| Run daily at fixed time | **Schedule Trigger** | `Asia/Kolkata` timezone + workflow **published** |
| Read & write database | **Google Sheets** | Match on `phone` with `Append or Update Row` (match on `member_id` for WF3 updates) |
| Send reminder | **WhatsApp (Send Template)** | Approved Utility template, exact parameter order, `Continue on Fail` ON |
| Receive payment event | **Webhook** | `POST`, `Raw Body` ON, verify `x-razorpay-signature`, filter `payment_link.paid` |
| Date calculations | **Code** | Plain text `YYYY-MM-DD` strings, month-end safe `addMonths()` |
| Failure alerting | **Error Trigger** | Link in every production workflow's Settings |

---

## 8 Common Mistakes to Avoid
1. Testing on real gym members instead of your own test number.
2. Leaving Google Sheet dates in default locale format instead of **Plain text `YYYY-MM-DD`**.
3. Trying to send free-form reminders outside the 24-hour window (must use approved template).
4. Putting offers/discounts in a Utility reminder template and getting hit with Marketing rates.
5. Leaving the Razorpay webhook without HMAC SHA256 signature verification.
6. Forgetting to **publish/activate** workflows (Schedule & Production URLs won't run).
7. Keeping the client's Google/n8n/WhatsApp accounts under your personal name.
8. Not putting exact scope and exclusions in writing.

---

## FAQs
- **Kya coding aani zaroori hai?** No — just copy-paste the JS snippets in `code-snippets/` and match field labels if you rename them.
- **Kya bina WhatsApp API ke reminder bhej sakte hain?** Yes (email/SMS), but for official WhatsApp reminders use WhatsApp Business Platform (Cloud API). Unofficial wrappers risk account bans.
- **Ek gym ke liye n8n ke kitne executions lagenge?** Workflows 2 & 4 run once daily (~60 executions/month). The rest depend on member signups/payments — Starter plan (2,500/month) is plenty for a single small gym.
- **Agar owner Excel hi use karna chahe to?** Explain Google Sheet as online Excel (works in browser & phone). Copy existing Excel rows once into `Members`.
- **Kya ₹10 se 15 hazaar pakka milenge?** No — it's an example setup fee, not a guarantee.

---

## 4-Week Final Action Plan
| Week | Phase | Chapters & Tasks |
| --- | --- | --- |
| **Week 1** | **Foundation** | Ch 2 & 3: Set up accounts, design Google Sheet, start WhatsApp Business verification & template approval |
| **Week 2** | **Build 1 + 2** | Ch 4 & 5: Import, configure, and test Workflow 1 & Workflow 2 |
| **Week 3** | **Build 3 + 4** | Ch 6 & 7: Import, configure, and test Workflow 3 (Razorpay or Cash/UPI) & Workflow 4 |
| **Week 4** | **Test & Sell** | Ch 8 & 9: Run edge-case tests, link Error Trigger, practice 10-min demo, pitch first 5 local gyms |
