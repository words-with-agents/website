---
title: "Agent vs. chat: what to hand off, and what not to"
description: Separate narrow preparation an agent can run on its own from the judgment, sign-off, and external messages that stay with you.
---

Asking an assistant to summarize a call is low risk. Letting it read a record, draft a reply, and send the follow-up in one run breaks trust the first time a step misses. Once one step fails quietly, you stop trusting the rest and shut it off.

In a chat, you steer every turn and see every answer before anything happens. With an agent, you hand over a goal, it runs several steps across files, websites, or apps, and you see the result afterwards. The same assistant can act as either, depending on how you use it.

Hand off narrow prep you can check fast and undo. Keep judgment, sign-off, and external messages with you.

![Three questions before you hand off a task. Three yeses: hand it to an agent. Any no: keep it in a chat, or do it yourself.](./agent-vs-chat/handoff-test.svg)

## How to do it

You have three choices for any task: do it yourself, ask in a chat, or hand it to an agent.

| Way of working | Best fit | Example |
| --- | --- | --- |
| Do it yourself | Sensitive moments, final calls, or quick jobs | Writing a dismissal note, choosing whom to hire |
| Ask in a chat | Exploring, drafting back and forth, testing an argument | Stress-testing a clause, sharpening a headline |
| Hand it to an agent | Narrow, repeatable prep across files or records | Pulling call notes, sorting requests into a table |

Before handing off a task, ask three questions.

1. **Can you check the result faster than doing it yourself?** If verifying every claim takes as long as doing the work, keep it.
2. **If it goes wrong, can you undo it?** You can delete a draft. You cannot unsend an email, reverse a payment, or restore wiped data easily.
3. **Could a new colleague do it on day one with the same brief?** If the work relies on unspoken history, write that down first or stay in a chat.

Three yeses mean the job fits an agent. Any no means stay in a chat or do it yourself.

**Hand off narrow prep.** Agents fit gathering, sorting, summarizing, drafting first passes, comparing documents, and reformatting messy tables.

**Know when not to use an agent at all.** A medical protocol starts with when not to use the treatment. Do the same. Keep the work with you whenever it involves:

- Judgment calls you must defend in a meeting, where blaming AI never clears you.
- Sign-off on anything that carries your name or signature.
- Sending messages, spending money, deleting data, or editing shared records without review.
- Sensitive moments with a person, such as hiring, dismissal, medical calls, or legal advice.

When an agent helps prepare one of these, separate drafting from acting. Give the drafting step no permission to send, pay, or delete.

**Split big work into checkable pieces.** Break multi-step work into stages that each end in a file or table you can inspect. Keep exploring separate from proving or deciding.

**Write a short plain-text brief.** Put five things in a plain text file: the goal, the inputs, what done looks like, what it must not do, and when to stop and ask. Any tool can read it, and a colleague can reuse it.

**Time your first few handoffs.** People often feel faster with AI even when setup and checking take longer than working by hand. Time the full round trip on your first few runs and cut handoffs that lose time.

The next two guides pick up after the handoff: [Checks over reminders](./checks-over-reminders.md) catches mistakes between steps, and [Review on the artifact, not in the chat](./review-on-the-artifact.md) covers reading the result.

## Field notes

**Sales.** An account manager lets an agent pull CRM notes and history to draft follow-up emails for each deal stage. The agent cannot send. Each morning she reviews the drafts, adjusts delicate wording, and sends them herself.

**PhD literature review.** A doctoral student separates finding papers from judging the argument. The agent gathers abstracts and formats citations into a table. She reads the papers, decides what supports the chapter, and writes the prose.

**Mathematics.** A mathematician separates exploring from proving. The agent tests small cases, runs calculations, and looks for patterns. He checks every line of the proof by hand.

**HR.** An HR lead lets an agent transcribe interviews and copy exact quotes into the record, so nobody misremembers what was said. She does not let it score candidates or write sensitive replies to staff.

## You may know it as

Every major AI assistant now has an agent mode next to its chat, for multi-step deliverables, office files, web browsing, and spreadsheets. The dated section below names them. Across major vendors, built-in controls pause before actions that send, spend, delete, or share. Staying with your assistant's built-in mode is the right call when the work is personal, occasional, and lives inside apps you already use.

## Where it stops

Built-in modes stop being enough when:

- You keep retyping background notes every week because your brief sits in old chats.
- A colleague runs your setup and gets weak results because your examples stayed in your account.
- A scheduled run touches dozens of records, turning step-by-step approval into rubber-stamping.
- You cannot tell in 30 seconds what changed before clicking approve.

## Details as of December 2026

These product names, approval settings, and study numbers will change, while the habit of separating narrow prep from human judgment stays.

**Built-in agent modes.**

- **ChatGPT Work.** OpenAI retired "agent mode" and moved longer multi-step work and finished deliverables to [ChatGPT Work](https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex), with on-screen approve or decline controls. Under [app permissions](https://help.openai.com/en/articles/20001495-managing-app-permissions-in-chatgpt), sending emails, messages, comments, or invitations, and purchases, prompt Deny or Allow once, while "Allow all tools" skips prompts.
- **Claude.** [Cowork](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork) has three approval modes: Manual pauses before actions, Auto runs an automated safety review, and Skip checks only tools set to "Always ask". [Claude in Chrome](https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely) pauses for approval and can confirm every action, leaving you responsible for published content, sent messages, and purchases. [Claude for Excel](https://claude.com/docs/office-agents/excel) confirms risky actions, warns before overwriting data, and says it is not recommended for final client deliverables without human review.
- **Microsoft 365 Copilot.** [Word, Excel, and PowerPoint Agents](https://support.microsoft.com/en-us/office/365-copilot-app/get-started-with-word-excel-and-powerpoint-agents-in-microsoft-365-copilot) generate a file, show a preview, and save it to OneDrive to open and polish. [Researcher](https://learn.microsoft.com/en-us/copilot/manage/faq-researcher) runs deep multi-step research with citations.
- **Google Gemini Tasks.** Formerly Gemini Agent and Spark, [Tasks](https://support.google.com/gemini/answer/16596215) confirms before sending communications, deleting data, sharing sensitive info, making purchases, or completing financial transactions, and lets you confirm planned edits to shared documents.

**Studies on boundary and speed.**

- **Inside vs. outside the boundary.** In a September 2023 [Harvard Business School and BCG study](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4573321) of 758 consultants, Dell'Acqua and colleagues found AI users completed 12.2% more tasks, 25.1% faster, with over 40% higher quality on 18 tasks inside what AI could handle. On a task just outside it, they were 19 percentage points less likely to reach a correct answer.
- **Perceived vs. actual speed.** In a July 2025 [METR study](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) of 16 experienced open-source developers across 246 real tasks with early-2025 tools, developers took 19% longer with AI. Beforehand they expected a 24% speedup, and afterwards still believed AI sped them up by 20%.
