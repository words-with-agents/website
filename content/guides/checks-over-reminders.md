---
phase: IV
title: Checks over reminders
description: A reminder asks the agent to use the right price. A check compares the price it used with the price list.
scene:
  drawing: Check
  steps:
    - The draft still quotes last year’s price of 120.
    - The check finds 135 in the price list and stops the quote.
    - The agent fixes the price. The check runs again and passes.
---

“Always use the latest price list.”

You wrote that in the instructions last week. Today there’s a quote on your desk for 120. The price went up to 135 in January.

You could add the word “always” in capital letters. Or you could put the draft next to the price list.

## Make the mistake visible

Imagine the agent is writing a quote for ten chairs. It finds last year’s proposal and copies the unit price. It multiplies 120 by ten and gets 1,200.

The arithmetic is right. The quote is short by 150.

Checking the sum won’t catch this mistake. You have to check the number that went into it. That’s why the first question is **where would I look to settle this?**

For a price, open the approved list. For a quote from a paper, open the page. For an appointment, open the booking.

## Build a check in a spreadsheet

Put the item code in column A and the quoted unit price in B. In C, look up the item code in the approved price list. In D, compare the two prices.

For this example, the sheet called Prices has item codes in A and prices in B. Each code appears once. Both sheets use the same currency and unit.

1. In C2, enter `=XLOOKUP(A2,Prices!A:A,Prices!B:B)`.
2. In D2, enter `=IFERROR(IF(B2=C2,"OK","Check price"),"Check source")`.
3. Fill both formulas down the rows of the quote.

Try the old price first. The row should say “Check price”. Enter 135 and it should say “OK”. Try a code that doesn’t exist. It should say “Check source”.

You’ve just tested the check against a mistake, a correction and a missing record. Microsoft documents [how XLOOKUP matches a value](https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929).

## Give the agent enough to fix it

“Wrong price” sends the agent looking for the problem again. A useful comment tells it where to look and what to leave alone.

> Line 4 quotes 120 per chair. The approved list gives 135 for that item. Update the unit price and recalculate the total. Keep the quantity and delivery date.

Run the comparison again. For ten chairs the new total should be 1,350. Keep the quote in draft until every row passes or someone reviews the difference.

## Put the check where it helps

If the agent prepares a price table, a proposal and a slide deck, check the table first. Otherwise you’ll be fixing the same chair in three places.

For a small job, comparing two documents by eye may be enough. If you keep making the same correction, give the next person a formula or a test they can run.

**In a report**, open the cited page and check that the quotation is there. Then read the paragraph around it. A word-for-word match can still leave out an important qualification.

**In software**, write a test for the case that failed. Run it against the old version first. If it passes before the fix, it hasn’t caught the mistake yet.

## What a passing check means

A matching price tells you that the draft agrees with the list. You still need to know whether the list is current and whether the customer has a separate agreement.

Try changing the list itself to 120. The old quote now passes. That’s a reason to keep the approved list separate from the files the agent can edit.

When a number needs a person’s judgment, [point to it on the draft](./review-on-the-artifact.md). Decide who can approve the exception before you [hand over the next job](./agent-vs-chat.md).
