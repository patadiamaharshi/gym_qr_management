# Data Privacy, WhatsApp Rules & Error Handling (Chapter 08)

## Data Privacy Basics
Member names and phone numbers are **personal data**. Follow these rules on every gym deployment:

1. **Sheet Access:** Keep the Google Sheet inside the **gym owner's Google account** and share only with necessary people. **Never turn on public link sharing.**
2. **Collect Explicit Opt-In Consent:** Collect written or form-based consent (`"Mujhe WhatsApp par membership updates chahiye"`). If a member asks to stop messages, immediately set `whatsapp_consent` to `No` (or remove them from reminders).
3. **Data Minimization:** Only collect what the system needs (name, phone, plan, dates, fee, payment status). **Do not collect** health details, ID proofs (Aadhaar/PAN), etc.
4. **Legal Compliance (India):** Personal data in India is governed by the **Digital Personal Data Protection Act, 2023 (DPDP Act)**. This guide is not legal advice — consult a qualified lawyer for the client's privacy notice and consent wording.
5. **Meta Rules:** Always submit templates in the right category (`UTILITY` for membership updates, no promo/offers). Never spam members — keep reminders limited (`REMIND_DAYS = [3, 0]`) to protect number quality rating.

## Common Errors & Exact Fixes

| Problem | Cause | Solution |
| --- | --- | --- |
| WhatsApp node `"invalid parameter"` | Template parameter order or count mismatch | Match n8n parameters exactly to `{{1}}`, `{{2}}`, ... and use fallback values for empty fields |
| Reminder not sent at all | Phone contains `+` or spaces, or member didn't give consent | Use Workflow 1 phone cleaner (`91XXXXXXXXXX`) and verify `whatsapp_consent = Yes` |
| Schedule workflow didn't run | Workflow not published/activated, or wrong timezone | Activate workflow and set timezone to `Asia/Kolkata` |
| Dashboard numbers are wrong | Date column isn't Plain text or format differs | Format columns `G, H, J, K` as **Plain text** with `YYYY-MM-DD` strings |
| Wrong expiry date | Month-end rollover or mismatched plan name | Use `addMonths()` code from Chapter 04 and match exact plan spellings (`Monthly`, `Quarterly`, `Half-yearly`, `Yearly`) |

## Error Monitoring Setup
- Import [`workflows/05-error-alert.json`](../workflows/05-error-alert.json), activate it, and select it as the **Error Workflow** in Settings of Workflows 1, 2, 3A/3B, and 4.
- Keep **"Continue on Fail"** enabled ONLY on the WhatsApp node in **Workflow 2** so one invalid phone number doesn't block reminders for the rest of the gym.
