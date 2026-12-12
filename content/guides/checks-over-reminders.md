---
phase: IV
title: Checks over reminders
description: Verify agent outputs outside the model against real files and fixed rules instead of writing longer prompts.
---

An early step in an agent run misses a pricing table, invents a citation, or bends a figure to fit the conclusion. Every step after it keeps running on that bad input, and the finished report reads cleanly from top to bottom.

<figure class="comparison">
  <dl>
    <div><dt>Draft</dt><dd>120</dd></div>
    <div><dt>2026 list</dt><dd>135</dd></div>
  </dl>
  <figcaption>Line 4: price is 120, the 2026 list says 135. Fix the price and keep the rest.</figcaption>
</figure>

A reminder is a sentence asking the agent to remember a rule, such as "always cite the page" or "use the 2026 price list". A check sits outside the agent, inspects the result against real files or fixed rules, and returns pass or fail the same way every time.

Stop piling longer rules into chat. Put a check outside the model so a bad result fails loudly before the next step runs or before your name goes on the work.

![A reminder is one more rule in a growing list the agent may skip. A check sits outside the agent, looks at every result, and sends a failing one back with what to fix.](./checks-over-reminders/reminder-vs-check.svg)

## How to do it

Reminders fail quietly for three reasons.

- **More rules mean lower follow-through.** As your list grows, the agent follows each rule less reliably, especially lines near the bottom.
- **Long runs lose the middle.** In long threads or thick packets of notes, an agent tracks details at the start and end of what it can see right now better than details in the middle.
- **Self-checks approve their own mistakes.** An agent checking its own draft tends to pass it. The errors that hurt are fluent, confident reports with one invented citation or one bent figure.

Move rules that matter up a ladder of checks, from lightest to strongest.

| Level | What it checks | Example |
| --- | --- | --- |
| 30-second self-checklist | Four or five fixed questions you run yourself before accepting a draft | Confirming a renewal note names the right account and promises no custom delivery date |
| Compare against the source | Every figure or claim points to its page, cell, or record, and you spot-check a few | Opening three cited pages in a research digest and checking the exact numbers |
| Fixed rule a program checks | Totals add up, dates stay in range, required fields exist, prices match, banned words stay absent | Matching every quoted price in a proposal against the 2026 price list |
| Independent second review | A fresh reviewer gets the original source files and the draft, never the first agent's word for it | Checking a contract summary against the signed PDF rather than the first agent's transcript |

**Make failing checks say what to fix.** A bare "failed" leaves the agent guessing. Name the exact line, the source value, and what to keep: "Line 4: price is 120, the 2026 list says 135. Fix the price and keep the rest." Clear messages let the agent repair the error on the next try.

**Follow the rule of three.** The first time an agent gets a rule wrong, fix it. The second time, tighten the brief or add one good example. The third time you type the same correction, stop reminding and turn it into an outside check.

**Check between steps, not only at the end.** Narrow handoffs from [Agent vs. chat: what to hand off, and what not to](./agent-vs-chat.md) hold up when each step passes a check before the next reads its output. Once the result passes, inspect it directly in [Review on the artifact, not in the chat](./review-on-the-artifact.md).

## Field notes

**Law.** A legal team requires every case in a draft motion to be verified against a court database before a partner reads it. Reminding an assistant "never invent cases" fails quietly, and courts have fined lawyers for filing invented citations. A lookup check flags a fake citation immediately.

**Research.** A PhD student compiling a literature review requires every quoted claim to carry a paper title and page number, then checks that the quote matches the PDF text verbatim. Unmatched rows go back before synthesis begins.

**Finance.** A finance lead never approves a month-end table by skimming prose. A spreadsheet formula reconciles every subtotal against the general ledger export and halts on any mismatch.

**Sales.** A sales operations team keeps one clean file for the 2026 price list. Every draft quote runs through a rule that compares each price against that file and flags mismatches by line.

## You may know it as

**Saved instructions and project instructions in chat apps.** Standing rules that load in every session are reminders, not checks. They work well for tone and style, and fall short when a mistake costs money or reputation.

**Spell check, spreadsheet validation, and hooks.** Spell check compares words against a dictionary, spreadsheet data validation blocks out-of-range cells, and coding tools run automatic hooks at fixed moments. Staying with built-in spell check, spreadsheet formulas, and a quick self-checklist is the right call when outputs are short, occasional, and easy to verify by eye.

## Where it stops

Reminders and spot-checks stop being enough when:

- You type the same correction for the third time across runs.
- A table or report grows past what eyeballing a few rows can catch.
- One missed input in an early step quietly poisons later steps.
- A colleague needs the same guardrails without carrying your personal checklist.
- One wrong figure, banned term, or fake citation carries financial, legal, or client cost.

## Details as of December 2026

These studies, court figures, product features, and tool links will change, while the habit of checking outputs outside the model stays.

**Studies on why reminders fade.**

- **Many instructions at once.** In the July 2025 [IFScale study](https://arxiv.org/abs/2507.11538), 20 models received 10 to 500 instructions at once. Even the best reached about 68% accuracy at 500 instructions, following earlier rules better than later ones.
- **Details in the middle.** In the 2023 [Lost in the Middle paper](https://arxiv.org/abs/2307.03172), Liu and colleagues found performance is often highest when relevant information sits at the beginning or end of an input and falls sharply when models must pull relevant information from the middle of long inputs.

**Real court cases.**

- In [Mata v. Avianca](https://caselaw.findlaw.com/court/us-dis-crt-sd-new-yor/2335142.html) on 22 June 2023 in the U.S. District Court for the Southern District of New York, lawyers filed a brief citing ChatGPT-invented cases and kept defending them after questioning. The court imposed a $5,000 penalty.
- As of 7 December 2026, Damien Charlotin's [AI Hallucination Cases database](https://www.damiencharlotin.com/hallucinations/) listed 2,417 court cases with AI-invented content.

**Hooks in coding tools.**

- [Claude Code hooks](https://code.claude.com/docs/en/hooks-guide) run user-defined shell commands at set points in its lifecycle so required actions always run rather than relying on the model to choose to run them.

**Open checking tools.** Each tool solves one concrete case:

- **Prose rules.** [Vale](https://vale.sh) is an open-source command-line linter under MIT that checks Markdown, HTML, and other text against YAML rules for words to avoid and spelling.
- **Product and field terms.** [glosslint](https://github.com/words-with-agents/glosslint), our MIT-licensed tool at Words With Agents, checks text against a list of terms to use and avoid, with what each means, in ESLint, x18n, or from the command line.
- **Grammar and style in office files.** [LanguageTool](https://github.com/languagetool-org/languagetool) is an LGPL open-source checker covering over 25 languages, with a LibreOffice add-on.
- **Messy tables.** [OpenRefine](https://openrefine.org) is a free BSD-3-Clause browser tool for cleaning and checking tables.
- **Structured data.** [JSON Schema](https://json-schema.org) is an open standard defining the fields structured data must contain.
