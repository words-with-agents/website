---
phase: V
title: Review on the artifact, not in the chat
description: Inspect drafts, tables, charts, and images directly with pinned comments and visible sources, plus how builders anchor comments for a model.
---

Scrolling through a long chat transcript to guess what changed takes almost as long as redoing the work yourself. A final approval only saves time when the finished result is easy to inspect.

An artifact is the thing the agent made, shown as itself: the draft, the table, the slide, the image, or the record. Review that artifact directly, with sources visible and notes pinned to the exact spot, instead of describing edits inside a chat window.

![In the chat, you describe where the problem is. On the artifact, you point at it: each comment is pinned to the exact bar or the exact words.](./review-on-the-artifact/chat-vs-artifact.svg)

## How to do it

Chat review breaks down fast. Typing "the third bar" or "the paragraph on pricing" leaves the agent guessing which bar or paragraph you mean. Changes hide in a long transcript, so you cannot tell in 30 seconds whether the work happened or whether one fix broke another line.

People are good at pointing. Pointing at a spot is faster and clearer than describing it, and the agent understands a pointer better than a description.

Use seven habits when you inspect an artifact.

1. **Comment on the spot.** Pin a margin note to exact words or an exact box on an image. On a quarterly slide, box the third bar and write "Should be 42, see the Q3 sheet".
2. **Batch your comments.** Read the whole artifact once, leave several pinned notes, and send them together. A communications lead reviewing a press release sends six notes in one batch so the agent revises the piece as a whole.
3. **Show sources beside claims.** Link every figure or quote to where it came from, and mark unsupported lines unfinished. A finance reviewer clicks a revenue number and opens the exact ledger row.
4. **Suggested edits, not silent rewrites.** Show before and after side by side so you accept or reject each edit one by one. A lawyer reviewing a contract summary sees in seconds whether a clause shifted.
5. **Lock what must not change.** Protect customer quotes, standard clauses, or passages in your own voice. The agent writes around locked text or comments in the margin only.
6. **Keep versions.** Compare version 3 with version 2 instead of rereading from page one. An HR lead reads the three changed lines and knows the rest stayed untouched.
7. **A queue of decisions.** Let the agent collect only the calls needing your judgment into one short list beside the artifact, instead of 40 chat messages. A sales manager clears three pricing exceptions in two minutes.

What should the agent remember from a pinned comment? [Seven ways to say a prompt](./seven-ways-to-say-a-prompt.md) shows how to tell a one-off edit from a rule for future drafts.

Pair this habit with narrow handoffs from [Agent vs. chat: what to hand off, and what not to](./agent-vs-chat.md) and outside checks from [Checks over reminders](./checks-over-reminders.md), so mechanical mistakes fail before the artifact reaches you.

## Field notes

**Product marketing.** A marketer reviewing a launch brief stops pasting paragraphs into chat. She pins five margin comments on the draft, locks two customer quotes, and sends the batch together, receiving version 2 with every change marked.

**Design.** A product designer reviewing a screen mock-up boxes two spots directly on the image: a crowded chart label and an uneven button. Neither note needs prose describing where to look.

**Law.** A deal lawyer requires every figure and clause summary in a memo to link to its source page. Unsupported lines stay marked unfinished, so a partner clears the queue in minutes.

## You may know it as

Many AI workspaces and word processors show a draft beside chat. You can select text and ask for a change, leave a margin comment tagging the assistant, or trigger quick controls for length, tone, and suggested edits.

Staying with those built-in views is the right call when you work alone on plain text drafts and only need quick local edits.

## Where it stops

Built-in document views stop being enough when:

- A second person needs to comment on the same artifact and see what the agent resolved.
- You need to point at part of a chart, slide, screenshot, or PDF where text selection cannot reach.
- You need to compare version 3 with version 2 directly instead of guessing what changed.
- The tool rewrites the whole draft when you asked for one paragraph, or has no comment threads.

## For people building apps: how a comment reaches the model

A comment has two parts: what the person said, and where. The "where" is the anchor. Without a durable anchor, an app guesses just like chat.

| Artifact type | Anchor data | After a new version |
| --- | --- | --- |
| Text | Exact quoted words, prefix and suffix, plus character offsets as backup | Match the quote and neighbors first; if gone, mark orphaned instead of guessing |
| Image or chart | A point or box in the image's own pixels, `x, y, width, height` from top-left, plus image version | Re-check on the new image; if replaced or cropped, mark orphaned |

**Text anchors.** Follow the W3C Web Annotation model. Store exact text with a short prefix and suffix in `TextQuoteSelector` so repeated phrases stay distinct, and store character positions in `TextPositionSelector` as backup.

**Image anchors.** Store a point or box in pixels, `x, y, width, height` from the top-left corner, as in W3C Media Fragments, together with the image version. Because models disagree on coordinate systems, convert coordinates explicitly before calling a model, and also draw the box or a numbered marker onto a copy of the image. The mark gives the model a second, visible copy of the anchor, so a coordinate mix-up shows.

**Structured comments and versions.** Send comments alongside the artifact as a short structured list carrying id, version, anchor, quoted text or pixel box, comment, and status, instead of loose chat text. Ask the agent to answer each comment by id and state what it changed so the user can resolve them one by one. Comments belong to a version; after a new version, re-anchor open comments or mark missing ones orphaned.

```json
[
  {
    "id": "c1",
    "version": 2,
    "anchor": {
      "type": "image_box",
      "unit": "px",
      "x": 417,
      "y": 128,
      "width": 38,
      "height": 52
    },
    "comment": "Should be 42, see the Q3 sheet.",
    "status": "open"
  },
  {
    "id": "c2",
    "version": 2,
    "anchor": {
      "type": "text_quote",
      "exact": "discounts for teams above twenty",
      "prefix": "Pricing starts at 49 per seat, with ",
      "suffix": " seats and a free trial for students.",
      "start": 36,
      "end": 68
    },
    "comment": "Say which teams: 20 seats or more?",
    "status": "open"
  }
]
```

## Details as of December 2026

These product details, specification dates, and model coordinate rules will change, while the habit of reviewing on the artifact stays.

**Reviewing in place in current tools.**

- **ChatGPT writing blocks.** Previously canvas, [writing blocks](https://help.openai.com/en/articles/20001246-working-with-writing-blocks-and-code-blocks-in-chatgpt) on the web let you select text, pick "Ask for changes", and describe the edit. With nothing selected it revises the whole draft, with no comment threads.
- **Claude Docs.** In [Claude Docs](https://support.claude.com/en/articles/16923645-get-started-with-claude-docs), select text, leave a comment, and mention `@Claude`. Claude replies in the thread, makes the change, and explains what it did and why. Roles are viewer, commenter, and editor.
- **Gemini Canvas and Google Docs.** [Gemini Canvas](https://support.google.com/gemini/answer/16047321) supports "Ask Gemini" and "Select & ask" on selected text, plus quick controls for length, tone, and suggested edits. In [Google Docs with Gemini](https://support.google.com/docs/answer/13447609), "Refine" rephrases, shortens, or shifts tone on selected text to accept or reject.
- **Microsoft Copilot Pages.** [Copilot Pages](https://support.microsoft.com/en-us/microsoft-365-copilot/add-and-manage-comments-in-microsoft-365-copilot-pages) lets you highlight text, add comment threads with `@mentions`, and resolve them.

**Standards and model coordinates.**

- **W3C Web Annotation Data Model.** A [W3C Recommendation](https://www.w3.org/TR/annotation-model/) from 23 February 2017. It defines `TextQuoteSelector`, `FragmentSelector`, `SvgSelector`, and `TextPositionSelector`, which the spec calls very brittle when the document changes. Open-source [Hypothesis](https://github.com/hypothesis/h), under BSD-2-Clause, stores text anchors with `TextQuoteSelector` using exact, prefix, and suffix fields.
- **W3C Media Fragments URI 1.0.** A [W3C Recommendation](https://www.w3.org/TR/media-frags/) from 25 September 2012. `#xywh=160,120,320,240` marks a 320 by 240 pixel box from top-left x=160, y=120, while `#xywh=percent:25,25,50,50` uses percentages.
- **Model coordinate systems.** [Claude computer use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) uses screenshot pixels from top-left, so shrinking a screenshot requires scaling returned coordinates back. [Gemini image understanding](https://aistudio.google.com/docs/image-understanding) scales boxes from 0 to 1000 in `[ymin, xmin, ymax, xmax]` order, where pixel equals value divided by 1000 times image size. Because two major model families disagree on the same image, an app must say which system it sends.
