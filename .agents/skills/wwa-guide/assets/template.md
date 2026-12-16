---
navigation.group: II
title: Share only what the task needs
description: Give an agent a separate working copy with only the files, rows and columns the job requires. Remove old drafts and private fields before the session starts.
---

Give an agent a **working copy**, a folder with only the records a task needs and no private fields. Sharing a whole folder works while every file is current and safe. It stops working once drafts, other accounts or private columns sit inside. Build the working copy first.

## Pick one current file per fact

Folders often hold an old draft beside the final file. When two files disagree, an agent can quote the older term. Copy only the current file.

![Two inputs for ACCT-A. The full folder holds four files, including a draft and ACCT-B. The working copy holds the signed contract and one rates row.](/guides/[slug]/folder-vs-copy.svg)

This sample folder holds four files across five accounts.

| Sample file | In folder | Working copy |
| --- | --- | --- |
| `acct-a-draft.pdf` | Draft, 90 days | Leave out |
| `acct-a-signed.pdf` | Signed, 30 days | Keep |
| `acct-b-signed.pdf` | `ACCT-B` contract | Leave out |
| `rates.csv` | Five accounts | `ACCT-A` row |

The working copy returns 30 days. Keeping `acct-a-draft.pdf` risks 90 days.

**Rule.** Copy one current file per fact and leave drafts and other accounts out.

## Strip fields the task must never see

One spreadsheet can still hold columns the job never uses. Phone numbers, bank details or internal costs must stay out. Delete those columns and replace names with codes.

This sample `rates.csv` has six columns: `account_code`, `name`, `phone`, `renewal_date`, `annual_fee` and `cost`. Removing `name`, `phone`, `cost` and four extra rows leaves one row and three columns.

```csv
account_code,renewal_date,annual_fee
ACCT-A,2030-01-01,900
```

If the draft includes a name, phone number or cost, check which file you shared.

**Rule.** Delete every unused row and private column before sharing the file.

## When to share the full folder

Building a working copy takes time and can hide a needed record. Keep the full folder when every file is approved and the task must search all of them.

| Sample task | Choice |
| --- | --- |
| Find travel rules across eight approved policies | Full folder |
| Draft one renewal notice from a mixed folder | Working copy |

**Rule.** Use the full folder only for approved searches, then trim to the matching file.

## Check a sample folder before and after

Trimming this sample folder for `ACCT-A`'s `2030-01-01` renewal leaves two files and removes 15 private cells (5 rows by 3 columns).

| Sample count | Before | After | Removed |
| --- | --- | --- | --- |
| Files | 4 | 2 | 2 |
| Conflicting drafts | 1 | 0 | 1 |
| Sheet rows | 5 | 1 | 4 |
| Sheet columns | 6 | 3 | 3 |
| Private cells | 15 | 0 | 15 |

Name both files in the sample prompt.

> Read `acct-a-signed.pdf` and `rates.csv`. State the notice period, renewal date and annual fee for `ACCT-A`. Stop if a value is missing.

Expect 30 days, `2030-01-01` and `900`, with no other account named. If a value is missing, add it and rerun.

**Rule.** Confirm zero conflicting drafts and zero private fields before running the prompt.

## Prepare a working copy

1. Create a separate task folder.
2. Copy only the current files needed.
3. Delete extra account rows and private columns.
4. Confirm no two files disagree.
5. Run the prompt and verify against the source.

Test the copy with three questions before starting.

- **Does the output need this file?** Leave out unused files.
- **Does a draft sit beside the final file?** Keep the final file.
- **Must this column stay private?** Delete it or use a code.

**Rule.** Run these steps and questions before sharing a mixed folder.

Apply [progressive disclosure](/guides/progressive-disclosure) to reference instructions and [check the finished draft against the source](/guides/checks-over-reminders).
