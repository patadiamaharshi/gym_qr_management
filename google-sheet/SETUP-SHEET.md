# Google Sheet Setup Guide (`Gym Manager`)

Follow these exact steps from **Chapter 03** (plus Column L from **Chapter 06** and Column M from **Chapter 05**):

## Step 1: Create the Sheet Under the Gym Owner's Google Account
- Always create the spreadsheet inside a Google account owned by the **gym owner** (never your personal account).
- Name the spreadsheet: **`Gym Manager`**
- **Privacy rule:** Never enable "Anyone with the link" public sharing. Only share with necessary staff/n8n OAuth account.

## Step 2: Create Tab 1 — `Members`
Write these exact headings in **Row 1** (do not change spelling or casing later — n8n matches columns by name):

| Col | Exact Heading | Purpose | Written By |
| --- | --- | --- | --- |
| A | `member_id` | Unique ID (e.g., `GYM-001`) | Workflow 1 |
| B | `name` | Member's full name | Workflow 1 |
| C | `phone` | WhatsApp number with country code, no `+` or spaces (e.g., `919876543210`) | Workflow 1 |
| D | `plan` | `Monthly`, `Quarterly`, `Half-yearly`, or `Yearly` | Workflow 1 |
| E | `plan_months` | `1`, `3`, `6`, or `12` | Workflow 1 |
| F | `fee` | Plan fee in INR | Workflow 1 |
| G | `start_date` | Membership start date (`YYYY-MM-DD`) | Workflow 1 |
| H | `expiry_date` | `start_date` + `plan_months` (`YYYY-MM-DD`) | Workflow 1 & 3 |
| I | `payment_status` | `Pending` or `Paid` | Workflow 1 & 3 |
| J | `last_payment_date` | Date of last payment (`YYYY-MM-DD`) | Workflow 3 |
| K | `last_reminder_date` | Date last WhatsApp reminder was sent (`YYYY-MM-DD`) | Workflow 2 |
| L | `last_payment_ref` | Razorpay Payment Link ID or `manual-<timestamp>` (prevents double extension on retries) | Workflow 3 |
| M | `whatsapp_consent` | `Yes` or `No` (from opt-in checkbox on Registration Form) | Workflow 1 |

## Step 3: Enforce Plain Text on Date Columns (CRITICAL)
Select columns **G, H, J, and K**, then click:
**Format → Number → Plain text**

This guarantees Google Sheets will never auto-reformat dates into locale formats (`DD/MM/YYYY` or `MM/DD/YYYY`), which breaks both Dashboard formulas and n8n comparisons.

## Step 4: Import Test Rows (Never Real Members First)
- For the minimal 3-row example from Chapter 03, import [`members-sample-3-rows.csv`](members-sample-3-rows.csv).
- For full edge-case & demo testing, import [`members-dummy-gym-10-rows.csv`](members-dummy-gym-10-rows.csv).
  - Replace the fake phone numbers (`91900000000x`) with **your own or a friend's WhatsApp number** before testing reminders.
- For existing 100–150 gym members when onboarding a real client, copy them once from Excel into `Members` using the exact same columns and `YYYY-MM-DD` plain text format.

## Step 5: Create Tab 2 — `Dashboard`
Paste the 4 formulas from [`dashboard-formulas.md`](dashboard-formulas.md) and verify the counts manually against the sample rows.
