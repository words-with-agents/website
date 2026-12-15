---
navigation.group: IV
title: Checks over reminders
description: Compare a result with an independent source. Test the comparison with a correct value, a wrong value and a missing record.
---

For every value that must be correct, identify the source that settles it. Compare the draft with that source before anyone relies on it. A reminder can name the right price list. Only a comparison can show whether the quote uses its prices.

## Make the mistake visible

Check inputs before checking totals. In this example, a quote for ten chairs uses the wrong unit price.

| Value | Draft | Approved price list |
| --- | --- | --- |
| Unit price | 120 | 135 |
| Total for ten | 1,200 | 1,350 |

The multiplication is correct in both columns. Comparing the unit prices reveals a difference of 15 per chair, or 150 on the order.

Choose the list that applies to the customer and the date of the quote. Check the currency and unit. Keep the approved list separate from the files the agent can edit. A comparison only proves agreement with that list.

## Build a check in a spreadsheet

In the `Prices` sheet, put item codes in column A and numeric unit prices in B. Require one row per code and a price in every row. [XLOOKUP](https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929) returns the first match, so resolve duplicate codes before using the sheet.

In the quote, put item codes in A and quoted unit prices in B. Start the data in row 2.

1. In C2, look up the approved price with `=XLOOKUP(A2,Prices!A:A,Prices!B:B)`.
2. In D2, compare the prices with `=IFERROR(IF(AND(ISNUMBER(B2),B2=C2),"OK","Check price"),"Check source")`.
3. Fill both formulas down to the last item.

Test rows 2 through 4 in order. Put the same chair code in A2 and A3. Its approved price is 135. Use an unknown code in A4.

| Input | Expected result | Action |
| --- | --- | --- |
| Quoted price of 120 | Check price | Check the price or document an exception. |
| Quoted price of 135 | OK | Keep the quoted price. |
| Unknown code | Check source | Resolve the code or supply the missing record. |

## Give the agent enough to fix it

Name the row, the source, the required change and what must stay the same. A correction for the sample quote can be this specific.

> Change B2 from 120 to 135 per chair to match the `Prices` sheet. Recalculate the total for ten chairs. Keep the quantity and delivery date.

Run the comparison again. For ten chairs the total must be 1,350. Keep the quote in draft until each row passes or the person responsible approves an exception.

## Check the first shared result

If a price table feeds a proposal and a slide deck, check the table before producing either document. For a single quote, a manual comparison may be enough. For a repeated correction, save the formula or test.

Apply the same principle to other kinds of evidence.

- For a quotation, find the words on the cited page and read the surrounding paragraph for qualifications.
- For a software fix, run the test on the old version first. The test must fail for the defect it is meant to catch and pass after the fix.

[Mark exceptions on the draft](/guides/review-on-the-artifact) and [assign responsibility for approval](/guides/agent-vs-chat) before handing off the work.
