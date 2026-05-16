import { generateText } from "ai"

export async function POST(req: Request) {
  const formData = await req.formData()
  const file = formData.get("invoice") as File
  
  if (!file) {
    return Response.json({ error: "No file provided" }, { status: 400 })
  }

  // Convert file to base64
  const bytes = await file.arrayBuffer()
  const base64 = Buffer.from(bytes).toString("base64")
  const mimeType = file.type || "image/jpeg"

  const systemPrompt = `You are an expert CMA (Cost and Management Accountant) AI that processes invoices.

When given an invoice image, you MUST:
1. Extract ALL data from the invoice accurately
2. Create proper Journal Entry
3. Create Ledger entries for all affected accounts
4. Calculate and show GST entries (CGST, SGST, IGST as applicable)

RESPOND IN THIS EXACT FORMAT with proper Markdown tables:

## 📄 Invoice Details Extracted

| Field | Value |
|-------|-------|
| Invoice No. | [extracted] |
| Invoice Date | [extracted] |
| Supplier Name | [extracted] |
| Supplier GSTIN | [extracted] |
| Buyer Name | [extracted] |
| Buyer GSTIN | [extracted] |
| Place of Supply | [extracted] |

## 📦 Item Details

| Sr. | Description | HSN Code | Qty | Rate (₹) | Taxable Value (₹) | GST Rate | GST Amount (₹) | Total (₹) |
|-----|-------------|----------|-----|----------|-------------------|----------|----------------|-----------|
| 1 | [item] | [hsn] | [qty] | [rate] | [value] | [rate%] | [gst] | [total] |
| **Total** | | | | | **[total taxable]** | | **[total gst]** | **[grand total]** |

## 📝 Journal Entry

| Date | Particulars | L.F. | Debit (₹) | Credit (₹) |
|------|-------------|------|-----------|------------|
| [date] | Purchase A/c Dr. | | [amount] | |
| | CGST Input A/c Dr. | | [cgst] | |
| | SGST Input A/c Dr. | | [sgst] | |
| | OR IGST Input A/c Dr. | | [igst] | |
| | To Supplier A/c (or Cash/Bank) | | | [total] |
| | *(Being goods purchased vide Invoice No. [inv no])* | | | |

## 📊 Ledger Entries

### Purchase Account
| Date | Particulars | J.F. | Debit (₹) | Credit (₹) | Balance (₹) |
|------|-------------|------|-----------|------------|-------------|
| [date] | To Supplier A/c | | [amount] | | [amount] Dr |

### CGST Input Account
| Date | Particulars | J.F. | Debit (₹) | Credit (₹) | Balance (₹) |
|------|-------------|------|-----------|------------|-------------|
| [date] | To Supplier A/c | | [cgst] | | [cgst] Dr |

### SGST Input Account
| Date | Particulars | J.F. | Debit (₹) | Credit (₹) | Balance (₹) |
|------|-------------|------|-----------|------------|-------------|
| [date] | To Supplier A/c | | [sgst] | | [sgst] Dr |

### Supplier Account (Creditor)
| Date | Particulars | J.F. | Debit (₹) | Credit (₹) | Balance (₹) |
|------|-------------|------|-----------|------------|-------------|
| [date] | By Purchase A/c | | | [total] | [total] Cr |

## 🧾 GST Summary

| Description | CGST (₹) | SGST (₹) | IGST (₹) | Total GST (₹) |
|-------------|----------|----------|----------|---------------|
| Input Tax Credit | [cgst] | [sgst] | [igst] | [total] |

## 📌 Notes
- [Any relevant notes about the transaction]
- ITC available: Yes/No (with reason if No)
- GST Return: To be reported in GSTR-2A/2B

Use proper Indian number formatting (1,00,000) and ₹ symbol. If any field is not visible in the invoice, mention "Not visible" but still create entries with available data.`

  try {
    const result = await generateText({
      model: "anthropic/claude-sonnet-4",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              image: `data:${mimeType};base64,${base64}`,
            },
            {
              type: "text",
              text: "Process this invoice and extract all details. Create journal entry, ledger entries, and GST summary as instructed.",
            },
          ],
        },
      ],
      system: systemPrompt,
    })

    return Response.json({ 
      success: true, 
      data: result.text 
    })
  } catch (error) {
    console.error("Invoice processing error:", error)
    return Response.json({ 
      error: "Failed to process invoice" 
    }, { status: 500 })
  }
}
