# 10-Minute Live Demo Script & Value Pillars (Chapter 09)

## What You Are Really Selling (Talk Outcomes, Not Tools)
The gym owner is **not** buying n8n or Google Sheets. They are buying these 4 outcomes:
1. **Roz ka bacha hua time (Daily time saved)** — Register aur Excel mein haath se dekhne ka kaam khatam.
2. **Renewal miss se bacha paisa (Zero missed renewals)** — Har expiry par time pe automated reminder.
3. **Pending payments ka saaf hisaab (Clear pending ledger)** — Roz ki report mein clear list of pending members.
4. **Professional brand experience** — Member ko brand jaisa timely WhatsApp reminder experience.

## 10-Minute Demo Walkthrough
1. **Open Dummy Sheet (2 min):** Open your dummy `Gym Manager` Sheet in front of the owner with 5–10 fake members (use [`google-sheet/members-dummy-gym-10-rows.csv`](../google-sheet/members-dummy-gym-10-rows.csv) or [`demo/index.html`](../demo/index.html)).
2. **Front-Desk Registration Form (2 min):** Fill out the Workflow 1 Form (or scan the front-desk QR code!) to add a new member. Show the new row appearing automatically in the `Members` tab with calculated `expiry_date` and `Pending` status.
3. **Expiry Reminder Demo (2 min):** Set one test member's expiry to **3 days from today**, run Workflow 2, and show the WhatsApp template message arriving on your phone.
4. **Payment Update Demo (2 min):** Run a test payment (Razorpay test mode or Cash/UPI Record Payment form). Show `payment_status` flipping to `Paid`, `last_payment_date` updating, and renewal expiry extending properly.
5. **Daily Owner Report (2 min):** Show the morning email/WhatsApp summary and ask the closing question:
   > *"Aaj aapko yeh jaankari nikalne mein kitna time lagta?"*

## Honest Expectations to Share Upfront
- WhatsApp Business verification and Meta template approval can take a few days (outside your control).
- Your first gym setup will take longer; the second gym is much faster because the Sheet and 4 workflows are reused.
- Setup fee (e.g. ₹10,000–₹15,000) is a realistic example, not a guarantee — pricing depends on city, demo quality, and gym size.
- Start with 1–2 gyms to refine your delivery process.
