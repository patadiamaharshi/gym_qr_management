# Meta WhatsApp Business Templates

All **business-initiated** WhatsApp messages outside the 24-hour customer service window MUST use an approved Meta template submitted in **Meta WhatsApp Manager**.

> **Important Rules (Chapters 02, 05, 07, 08):**
> - Submit in **Utility** category (no offers, discounts, or promo words — otherwise Meta can reclassify as **Marketing**, which costs ~₹0.86/msg vs ~₹0.115/msg Utility in India, GST extra, as-of 2026-11-13).
> - Never use free-form text for scheduled reminders.
> - **Parameter order in n8n MUST match `{{1}}`, `{{2}}`, etc.** or Meta returns `"invalid parameter"`.
> - **No newline characters (`\n`)** are allowed inside WhatsApp template body parameters.
> - Always verify current rates on Meta's official pricing page: https://developers.facebook.com/docs/whatsapp/pricing

---

## Template 1: Membership Expiry Reminder (Workflow 2)
- **Suggested Name:** `gym_expiry_reminder`
- **Category:** `UTILITY`
- **Language:** `en` or `en_IN` (or `hi` / Hinglish)
- **Exact Body Text:**
```text
Namaste {{1}}, aapki gym membership {{2}} ko khatam ho rahi hai. Renew karne ke liye gym par aayein ya hamse sampark karein. Dhanyavaad!
```
- **n8n Body Parameters (exact order):**
  1. `{{ $json.name }}`
  2. `{{ $json.expiry_date }}`
- **Sample Values for Meta Review:** `Rohit Kumar`, `2026-12-28`

---

## Template 2: Owner Daily Report — Single Line (Workflow 4, Tareeka 2)
- **Suggested Name:** `gym_owner_daily_report`
- **Category:** `UTILITY`
- **Language:** `en` or `en_IN`
- **Exact Body Text:**
```text
Gym report {{1}}: Active {{2}}, Expired {{3}}, Pending payments {{4}}. Poori list Sheet ke Dashboard tab par dekhein.
```
- **n8n Body Parameters (exact order):**
  1. `{{ $json.date }}`
  2. `{{ $json.active }}`
  3. `{{ $json.expired }}`
  4. `{{ $json.pending }}`
- **Sample Values for Meta Review:** `2026-12-25`, `8`, `2`, `3`

> **Tip:** Chapter 07 recommends starting with **Tareeka 1 (Email/Gmail)** because it includes member names, needs no template approval, and has zero per-message cost. Add WhatsApp (Tareeka 2) when the owner specifically requests it.

---

## Template 3: Optional Welcome Message (Workflow 1)
- **Suggested Name:** `gym_member_welcome`
- **Category:** `UTILITY`
- **Language:** `en` or `en_IN`
- **Suggested Body Text:**
```text
Namaste {{1}}, gym mein aapka swagat hai! Aapka {{2}} plan {{3}} se shuru ho gaya hai aur {{4}} tak valid hai. Membership ID: {{5}}. Dhanyavaad!
```
- **n8n Body Parameters (exact order):**
  1. `{{ $json.name }}`
  2. `{{ $json.plan }}`
  3. `{{ $json.start_date }}`
  4. `{{ $json.expiry_date }}`
  5. `{{ $json.member_id }}`
