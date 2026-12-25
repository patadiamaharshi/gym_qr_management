# Tab 2: Dashboard Formulas (Read-Only for Owner)

> **Rule:** n8n NEVER writes to the `Dashboard` tab. Only formulas live here.  
> Assumes `Members` tab has `member_id` in **Column A**, `expiry_date` in **Column H**, and `payment_status` in **Column I**.

| Cell (Col A) | Label | Cell (Col B) | Exact Formula |
| --- | --- | --- | --- |
| `A1` | **Total members** | `B1` | `=COUNTA(Members!A2:A)` |
| `A2` | **Active members** | `B2` | `=SUMPRODUCT((Members!H2:H<>"")*(Members!H2:H>=TEXT(TODAY(),"yyyy-mm-dd")))` |
| `A3` | **Expired members** | `B3` | `=SUMPRODUCT((Members!H2:H<>"")*(Members!H2:H<TEXT(TODAY(),"yyyy-mm-dd")))` |
| `A4` | **Pending payments** | `B4` | `=COUNTIF(Members!I2:I,"Pending")` |

## Why `SUMPRODUCT` + `TEXT(TODAY(),"yyyy-mm-dd")`?
- Because `YYYY-MM-DD` strings sort alphabetically in exact chronological order.
- If any number looks wrong, verify that **Columns G, H, J, and K** on the `Members` tab are formatted as **Format → Number → Plain text** and stored as `YYYY-MM-DD` text (no locale conversion like `DD/MM/YYYY`).

## Exact Count Definitions (Confirm with Gym Owner)
- **Active:** `expiry_date` is today or in the future (`>= today`)
- **Expired:** `expiry_date` is before today (`< today`)
- **Pending:** `payment_status` equals `"Pending"`
