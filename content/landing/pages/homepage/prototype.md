# Prototype: homepage

**Status: draft**

Based on: `content/landing/pages/homepage/brief.md`, `content/landing/product.md`, `content/landing/features.md`, `content/landing/story.md`, `content/landing/research/icp.md`, `content/landing/competitors.md`, `content/landing/proof/proof.md`, and `content/landing/seo-brief.md` (missing: published starter guides, Discord invite URL, and direct reader interviews).

- **Title tag:** Words With Agents: Plain principles for working with AI agents
- **Meta description:** An open manual of plain guides and open tools for working with AI agents in any field. Preview the seven-question map and starter outlines for handoffs, checks, and review.
<!-- TODO: launch swap Meta description once the three starter guides publish: "An open manual of plain guides and open tools for working with AI agents in any field. Learn what to hand off, how to check output, and how to review fast." -->
- **URL:** /

## Page strategy

- **For:** non-engineers (product marketing, customer success, sales/CRM, finance/accounting, HR, legal, academic research, operations, UX design) who use Claude, ChatGPT, or Copilot weekly and are starting to hand off multi-step work to AI agents, plus engineers who share plain guides with non-technical teammates
- **Want:** hand off recurring, multi-step work to an AI agent and stand behind the result without redoing the job by hand
- **Main action:** open a published starter guide (launch is gated on the three starter guides shipping); in pre-launch preview, clicking a question opens its working outline (no analytics event is wired yet), button "Read the guides" → #features
- **Visitors know:** problem-aware (they use Claude, ChatGPT, or an AI agent weekly and keep hitting silent errors, repeating instructions, or review friction)
- **Primary keyword:** none
- **Lead:** story-led
- **Added sections:** none

## Page plan

- **Pains → features:** letting an agent act breaks trust when one step misses → Question 1 ('Agent vs. chat: what to hand off, and what not to') and Question 3 ('What it can touch and do'); silent, plausible mistakes slip past longer prompts → Question 4 ('Checks over reminders'); inspecting chat takes as long as redoing the work when your name is on it → Question 5 ('Review on the artifact, not in the chat'); working setups stay trapped in old chats and break for teammates → Question 2 ('What it knows, and must never see') and Question 6 ('How a team shares and owns it')
- **Promises:** plain language first with no coding needed (`brief.md`, `features.md`); human accountability and outside checks instead of blind autonomy (`brief.md`, `features.md`); free open access with no account or paywall, plus MIT open-source tools linked only where prose habits stop (`product.md`, `proof.md` Claims 1 and 2a)
- **Left out:** Trust line (pre-launch, `proof.md` has no ratings, dated reader numbers, or logos); How it works (cut per `brief.md` to keep the page lean, the seven-question map carries the path directly); Promise strip (cut per `brief.md`, core commitments live inside Hero and Solution); Showcase (pre-launch, no published guide screenshots or reader examples in `proof.md` yet); Numbers (fewer than 3 reader-facing authority stats in `proof.md`, and GitHub stars are too small to feature); Comparison (omitted to keep the page lean and avoid filler; contrasts sit naturally inside Problem and Solution); Testimonials (pre-launch, `proof.md` has zero reader quotes); Pricing (everything is free with no tiers, no account, and no paywall); FAQ (cut per `brief.md`, homepage questions from `seo-brief.md` are answered inside Problem, Solution, and Features)
- **Added:** none

---

## 1. Nav

**Body:** "Words With Agents · 'The problem' (#problem) · 'The seven questions' (#features) · 'Open tools' (https://github.com/words-with-agents) · 'Read the guides'"

**CTA Primary:** `Read the guides` → #features

---

## 2. Hero
<!-- Layout: split -->

**Headline:** "Working with agents is a craft."
**Subhead:** "An open manual of plain guides and open tools for anyone working with AI agents, in any field."

**CTA Primary:** `Read the guides` → #features
**Next to the button:** "Free to read, with no account or paywall. The starter guides are in progress, and each question opens its working outline."
<!-- TODO: launch swap Next to the button once the three starter guides publish: "Free to read, with no account or paywall. Works in Claude or ChatGPT without code." -->

> **Visual:** Engraved Llull wheel seal on warm paper (file: brand/wwa-seal.svg)

---

## 4. Problem
<!-- Layout: cards -->

**Headline:** "Most mistakes with agents have nothing to do with the model."
**Subhead:** "They happen in the work around it: what you hand off, how you check the output, and where you keep what worked."

### Handing off the whole job at once

**Body:** "Asking AI to summarize a call is low risk. Having it read a record, draft the reply, and file the follow-up in one run is where things break. Once one step gets it wrong often enough, nobody trusts the rest either, and you shut the workflow off."

> **Visual:** Three-step workflow card with one step marked failed

### A polished report that's quietly wrong

**Body:** "An early step misses a pricing table, invents a citation, or bends a figure to fit the conclusion. Every step after it keeps going on bad input. By the time the report reaches you, it reads smoothly. Adding another reminder to the prompt won't fix it."

> **Visual:** Clean report excerpt with one flagged figure mismatch

### You still have to explain it in the meeting

**Body:** "Saying the AI wrote it won't get you off the hook when a client or manager asks where a number came from. If the agent only chats about the work, checking every line is a slog. You end up redoing the draft yourself."

> **Visual:** Long chat transcript beside an unread draft document

### What worked last week stays trapped in an old chat

**Body:** "You get a solid result once, then the same chat stops following your rules by your next meeting. Hand that prompt to a colleague and it falls flat, because the account background, tone rules, and one example of good work stayed behind."

> **Visual:** Two side-by-side chats missing the same context note

---

## 5. Solution
<!-- Layout: statement -->

**Headline:** "Hand off narrow work, and inspect the result before your name goes on it."
**Body:** "You don't need to write code, create an account, or leave Claude or ChatGPT. Words With Agents is building short, free guides that will show what stays human, how to check outputs outside the model, and when your current tool is already enough. When written rules fall short, the guides will point to free, open-source tools on GitHub that anyone can inspect, instead of tying you to one AI company."
<!-- TODO: launch swap Body to present tense once the three starter guides publish: "You don't need to write code, create an account, or leave Claude or ChatGPT. Words With Agents gives you short, free guides that show what stays human, how to check outputs outside the model, and when your current tool is already enough. When written rules fall short, the guides point to free, open-source tools on GitHub that anyone can inspect, instead of tying you to one AI company." -->

> **Visual:** Wide single-guide layout showing habit, limit, and check

---

## 8. Features
<!-- Layout: rows -->

<!-- TODO: link to published starter guide URLs at launch; pre-launch preview opens under-construction outlines -->

**Headline:** "The seven questions the manual answers"
**Subhead:** "Three starter guides ship at launch for handoffs, checks, and review, and four more come next. Until launch, each question opens its working outline."
<!-- TODO: launch swap Subhead once the three starter guides publish: "Start with the three starter guides on handoffs, checks, and review, while four more guides come next." -->

### What to hand off, and what not to
**Status:** Starter guide

**Body:** "Chat works back and forth while you steer each turn. An agent takes a delegated multi-step job across tools and files, within clear permissions and review. 'Agent vs. chat: what to hand off, and what not to' will separate narrow prep and sorting from the judgment, sign-off, and external messages that stay with you."

> **Visual:** Split table separating chat tasks from bounded agent work

### What it knows, and must never see
**Status:** Coming next

**Body:** "A prompt on its own forgets your company context. Paste raw files into a chat, and you risk exposing client or employee data. This guide will cover where to store reusable background files outside old chats, and how to keep private records out of reach."

> **Visual:** Context folder note beside a private data boundary box

### What it can touch and do
**Status:** Coming next

**Body:** "Grant permission per action instead of trusting an agent all at once. Reading a call transcript shouldn't carry the same access as sending a client email, editing a record, or running up costs with no spending limit. This guide will separate read-only work from anything that changes real data or goes out under your name."

> **Visual:** Permission checklist separating read-only steps from approved actions

### How you know it is right
**Status:** Starter guide

**Body:** "Longer rules in chat won't catch a bad input before the next step runs on it. 'Checks over reminders' will show how to verify outputs outside the model against real files and fixed rules. When written checks fall short, it will link to open-source checking tools."

> **Visual:** Output check flagging a missing table before step four

### How you review, steer, and recover
**Status:** Starter guide

**Body:** "Scrolling through a long transcript to guess what changed takes almost as long as redoing the work yourself. 'Review on the artifact, not in the chat' will show how to inspect the finished draft, table, or record with sources visible, so you can spot mistakes fast and sign off without rebuilding it by hand."

> **Visual:** Finished draft with inline change marks and source links

### How a team shares and owns it
**Status:** Coming next

**Body:** "A workflow that works for one person often breaks the first time a colleague runs it without the latest rules or examples. This guide will cover how teams package shared context and review edits to instructions. When setups need to stay portable across apps, it will point to open-source syncing tools where they help."

> **Visual:** Shared team playbook with versioned rules and examples

### How it scales
**Status:** Coming next

**Body:** "A routine built for one weekly summary starts to creak when recurring runs fire every morning across a team. This guide will map where familiar tools like Claude or ChatGPT hit their limit, and when moving to repeatable setups and open-source tools pays off."

> **Visual:** Diagram comparing one weekly task to shared team runs

---

## 15. Final CTA
<!-- Layout: banner -->

**Headline:** "Stand behind what comes back."
**Body:** "The three starter guides on handoffs, checks, and review are being written now for everyday work, whatever your field. Pick a question on the map to read its working outline."
<!-- TODO: launch swap once the three starter guides publish and Discord opens: "Start with the three starter guides on handoffs, checks, and review, whatever your field. Join Discord to talk through a guide or bring a real case from your work." and restore CTA Secondary: Join Discord -->

**CTA Primary:** `Read the guides` → #features
**Next to the button:** "Free and open, with no account or paywall."

> **Visual:** Checklist of a reviewed draft ready to sign off

---

## 16. Footer

**Body:** "Words With Agents · Plain principles for working with AI agents. Links: 'The problem' (#problem), 'The seven questions' (#features), 'Open tools on GitHub' (https://github.com/words-with-agents). Open source: 12 MIT-licensed tools on GitHub, 11 published on npm."

<!-- TODO: at launch, add 'Join Discord' link to Footer once the Discord server invite URL is created -->
<!-- TODO: add final privacy notice and site license link before launch (website repo is currently private pre-launch; 12 public tool repos on GitHub are MIT-licensed) -->
