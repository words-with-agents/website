# Ideal Customer Profile: Words With Agents

Based on: 62 verbatim public quotes in [public-quotes.md](data/public-quotes.md) (26 active first-person non-technical users — 10 stated roles, 16 inferred — plus 34 builders/vendors, 1 refuser, and 1 email recipient; 20 Reddit threads and 7 HN threads), counted by [count_themes.py](scripts/count_themes.py) in [findings.md](findings.md). Zero direct user interviews yet (pre-launch). Public quotes describe users of Claude, ChatGPT, Copilot, and custom agent setups, not existing Words With Agents readers.

## Primary ICP

| | |
|---|---|
| **Who** | Non-engineering knowledge workers (product marketing, customer success, sales/CRM, finance/accounting, HR, legal, academic research, operations, UX design) who already use Claude, ChatGPT, or Copilot weekly `(assumption on frequency)` and are trying to hand off recurring, multi-step work safely (26 of 62 public quotes). |
| **Situation** | They have moved beyond one-off questions into recurring work: QBR prep and customer follow-ups (#7, #52, #54), month-end variance commentary and spreadsheet checks (#56, #58), multi-step reports (#49), interview transcription/evaluation forms (#60), UI design systems (#15), and contract or literature review (#12, #33). |
| **Main pains** | Silent, plausible errors that pass through multi-step work unnoticed (#49, #57; echoed by builders #2, #33); spending so much time manually checking or rewriting outputs that automation barely pays off (#46, #56, #62; echoed by builders #30, #38); and losing working setups because context stays trapped in old chats or drifts across teammates (#51, #54, #55). |
| **Trigger moments** | Only 2 explicit `trigger` quotes exist in the corpus and both come from builders: catching a fabricated citation asked for by a colleague (#29), and a technical lead asking for plain articles to explain business-process agents to non-technical counterparts (`n=1`, #43). Non-technical triggers (catching a silent error before a meeting, #49/#50) are inferred from pain quotes. |
| **How they decide** | `(assumption)` They land from a social post or a teammate's link, scan in under a minute to see if the guide is written in plain language rather than developer jargon, test whether the pattern works in Claude or ChatGPT without switching tools, and bookmark or share it if it solves one concrete failure mode. |

## Segments

### 1. Solo domain practitioners delegating recurring work
- **Who:** Individual contributors and managers in marketing, finance, sales, HR, legal, or research using Claude, ChatGPT, or Copilot on recurring tasks (23 of 26 non-tech quotes in corpus: all `non_tech_user` quotes except #51, #52, #54).
- **Trigger:** `(inferred from pain)` A multi-step task quietly produces a confident wrong report, bent figure, or sloppy draft that their own name is attached to (#49, #50, #57, #59).
- **Main pain:** They know they are still personally liable ("But Claude said so isn't getting anyone out of that", #50; "my name is on it", #35), so they either restrict AI to tiny edits (#57) or re-check every line by hand (#56, #58).
- **Where they come from:** Social posts, Reddit/LinkedIn discussions, or search when hitting a specific workflow wall `(assumption)`.

### 2. Team leads trying to share working setups across colleagues
- **Who:** Customer success leads and product marketing managers whose individual workflows work but break when handed to teammates (3 of 26 non-tech quotes: #51, #52, #54; echoed by 2 team-ops builders: #39, #40).
- **Trigger:** `(inferred from pain)` A teammate runs the same saved prompt and gets bad results because half the context was missing (#52), or everyone ends up maintaining a slightly different version (#51, #54).
- **Main pain:** Keeping shared context, examples, and corrections accurate without one person's bad rule becoming everyone's reality (#39, #40, #51, #54).
- **Where they come from:** Team workflow communities and peer recommendations `(assumption)`.

### 3. Technical practitioners and leads sharing guides with non-technical peers
- **Who:** Engineers, workflow builders, and technical leads who already know deterministic checks and scoped agents (34 of 62 corpus quotes) and work alongside non-technical teams.
- **Trigger:** Trying to explain agent workflows and boundaries to non-technical counterparts without writing an explainer from scratch (`n=1` explicit trigger, #43; jargon gap echoed in #32, #36, #42, #44).
- **Main pain:** Existing agent writing assumes code, CLIs, and developer concepts ("AI is by programmers for programmers", #42), making it unusable as a handout for marketing, sales, or legal teammates.
- **Where they come from:** Hacker News, GitHub, X/social, and engineering newsletters `(assumption)`.

## SPICED

### Situation
- Knowledge workers across product marketing, customer success, finance, HR, sales, legal, and research already use Claude, ChatGPT, or Copilot on recurring tasks rather than one-off chat (#7, #12, #49, #52, #58, #60).
- Many organize recurring tasks into saved projects, skills, or multi-step pipelines connected to real business records (#8, #37, #49, #52, #54).
- Builders in the same threads rely on separating deterministic scripts from model reasoning (14/34 builder quotes on `checks_over_prompts`, e.g., #6, #24, #25), whereas non-technical users mostly rely on prompts, examples, and manual review (only 2/26 non-tech quotes on `checks_over_prompts`: #15, #53; manual review in #56, #58, #60).

### Pain
- **Silent, compounding errors:** "One of those steps confidently gets something wrong and passes it down the chain. [...] you might have a really impressive-looking report that's wrong in ways you wouldn't even notice." (#49; echoed in #1, #2, #33, #57).
- **Hard-to-inspect outputs and slow review:** "they could chat about the work, but I couldn't tell in 30 seconds if the work actually happened." (#38; echoed in #30, #46, #56).
- **Unclear boundaries for what to hand off vs. keep human:** "Using AI to summarize calls or suggest what to do next is one thing, but letting it actually take action is a different story." (#7; echoed in #9, #58, #60, #61).
- **Context loss and team drift:** "My Claude knows things that my PM's Claude doesn't, and the other way around." (#51; echoed in #52, #54, #55).
- **Programmer-only advice:** "AI is by programmers for programmers. AI agents might make perfect sense to someone who understands a posix pipe. Marketers don't." (#42; echoed in #32, #36, #43).

### Impact
- Workflows get abandoned when error rates destroy team trust ("so the whole agent died", #24) or enterprises keep AI stuck in read-only mode (#45).
- People fall back to doing the work themselves ("like I still had to do it all myself in the end", #62; "verifying synthesized information is much more of a slog", #46; "just more rework costs", #59).
- Unchecked runs cause real cost, embarrassment, or data exposure: "$133 in 21 unwanted calls" (#16), a colleague asking to forward a non-existent paper after two weeks of skimming (#29), or leaking confidential/client data (#34, #44, #61).

### Critical Event
- Catching a silent failure after relying on the output: a fabricated citation asked for by a colleague (#29 — explicit builder trigger), an unseen contract table omission (#33), or a multi-step report that breaks in a meeting (#49, #50 — inferred from pain).
- Realizing longer prompts or reusing old chats stop working and degrade output quality (#22, #55 — inferred from `what_changed`/`pain`).
- Needing a plain explanation of agent workflows to share with non-technical colleagues (`n=1` explicit builder trigger, #43).

### Decision
- **How they decide:** `(assumption)` Discover a guide through a social post or a colleague's link, open one starter guide for the exact problem they hit, read it with zero signup, and either apply one pattern in their current tool or join Discord to ask about their field case.
- **What they decide on:** `(assumption)`
  1. Written in plain language for their kind of work, with zero unexplained developer jargon (supported as an objection by #36, #42).
  2. Honest about failure modes and when NOT to use an agent (supported by #9, #57, #58, #61).
  3. Concrete enough to use inside the tools they already have (Claude, ChatGPT, Copilot) before installing anything new `(assumption)`.
  4. Fast to scan and apply without adding heavy governance ceremony (supported by #30, #36).

## Objections

| Objection | What answers it |
|---|---|
| "AI is by programmers for programmers." (#42) / "they'd give you a blank expression because they don't know what cryptographic proof means." (#36) | Every homepage headline, seven-question entry, and starter-guide opening is written in plain language with cross-field examples before any technical detail. |
| "Cannot trust their output on anything else more complex as it will bend figures to fit the outcome." (#57) / "But Claude said so isn't getting anyone out of that." (#50) | The manual never promises full autonomy; it treats human accountability, reversibility boundaries, and external checks as the core of the craft. |
| "There are also a million AI tools for basically every tiny part of marketing. But then I look at the actual workflow and it's still jumping between 15 tabs and very haphazard workflow." (#62) | Every guide teaches a tool-neutral pattern first that works in Claude or ChatGPT, and links MIT open-source tools only where they help. |
| "A final approval only saves time if the result is easy to inspect." (#30) | Guides focus on narrow jobs, concrete output examples, and checks that make verification faster than redoing the work. |

## Fit signals

| Good fit | Poor fit |
|---|---|
| Uses Claude, ChatGPT, Copilot, or an agent on real recurring work (#7, #49, #52, #58). | Refuses AI outright on moral or practical grounds (#13). |
| Wants predictable boundaries, faster review, and reusable context across runs or teammates (#9, #31, #54). | Wants "set and forget" full autonomy with no human review `(assumption — derived from complaints about blind delegation in #49, #59)`. |
| Technical lead looking for plain-language references to share with non-technical peers (#43). | Looking to buy a turnkey vertical SaaS app or managed agency instead of learning the craft `(assumption)`. |

## In their words

Verbatim public quotes only (zero founder statements; attributed by role, never username), cited from [public-quotes.md](data/public-quotes.md):

### Pain
> "One of those steps confidently gets something wrong and passes it down the chain. The remaining steps just carry on working with that wrong information. By the time the final output gets to you, you might have a really impressive-looking report that's wrong in ways you wouldn't even notice." (Stated role: product marketer, `r/ProductMarketing`, #49 — non-tech)

> "And when it's wrong you're the one who has to explain it in the meeting. But Claude said so isn't getting anyone out of that." (Inferred role: product marketer, `r/ProductMarketing`, #50 — non-tech)

> "Using AI to summarize calls or suggest what to do next is one thing, but letting it actually take action is a different story." (Inferred role: sales workflow owner, `r/CRM`, #7 — non-tech)

> "Where I struggle is that it misses the context, or it's already out of date by the time I leave my next meeting. It's also hard to make sure everyone is working from the same context. My Claude knows things that my PM's Claude doesn't, and the other way around." (Stated role: product marketing manager, `r/ProductMarketing`, #51 — non-tech)

> "Cannot trust their output on anything else more complex as it will bend figures to fit the outcome." (Inferred role: finance/accounting practitioner, `r/ACCA`, #57 — non-tech)

> "Use Claude for this, use Claude for that, and I'll tell you what, in one sentence: it was AWFUL. It was underwhelmingly awful for me, like I still had to do it all myself in the end." (Inferred role: marketer, `r/MarketingandAI`, #62 — non-tech)

> "A final approval only saves time if the result is easy to inspect." (Inferred role: workflow reviewer, `r/AI_Agents`, #30 — builder-coded)

> "The prompts were fine. The output was confident, fluent and blind to the pricing schedule. You cannot prompt your way out of that, and you can't see it from the outside." (Stated role: legal AI builder, `r/legaltech`, #33 — builder-coded)

> "AI is by programmers for programmers. AI agents might make perfect sense to someone who understands a posix pipe. Marketers don't." (Inferred role: technical commenter, Hacker News, #42 — builder-coded)

### Trigger moments
*(Both explicit trigger quotes in the corpus come from builders.)*

> "I had a research digest agent with search, summarization, scoring, the works. It felt clever. Then a colleague asked me to forward one of the papers it had \"summarized,\" and the paper did not exist." (Inferred role: research workflow builder, `r/AI_Agents`, #29 — builder-coded)

> "I am just beginning to wrap my head around AI agents running business processes much less communicating it to my nontechnical counterparts. If you have any good articles, please let me know." (Inferred role: technical lead, Hacker News, #43 — builder-coded)

### What changed
> "The key is granting permission per action, not trusting or distrusting the agent as a whole." (Inferred role: sales operations practitioner, `r/CRM`, #9 — non-tech)

> "The biggest lesson: save the context, not just the prompt. A great QBR prompt is useless without the account background, tone guidelines and an example of a good output. Once those live with the prompt, results stop being hit or miss." (Inferred role: customer success / sales ops practitioner, `r/CustomerSuccess`, #54 — non-tech)

> "Saving the prompt is the easy part, and most people stop there. What made ours reusable was saving the inputs with it: which account fields, call notes, and ticket history the prompt expects, plus one example of a good output." (Inferred role: customer success practitioner, `r/CustomerSuccess`, #52 — non-tech)

> "what ive seen actually stick is never a general agent, its narrow workflows with one job each. [...] boring but it runs every day without anyone babysitting it." (Inferred role: operations practitioner, `r/AI_Agents`, #37 — non-tech)

> "the silent part is the real problem, more than the failure rate. a step that errors is cheap, a step that returns something plausible and wrong poisons every step after it. checking each output against something that isn't the model fixed most of mine." (Inferred role: agent workflow practitioner, `r/AI_Agents`, #2 — builder-coded)

> "Trust comes from constraints you can prove, not personality you write into the prompt." (Inferred role: production agent operator, `r/AI_Agents`, #16 — builder-coded)

> "make them checkable instead of prose the model has to remember." (Inferred role: Claude user enforcing project rules, `r/ClaudeAI`, #41 — builder-coded)

### Why they chose us
No customer quotes yet (Words With Agents is pre-launch). Collect first reader quotes via Discord and guide feedback links once the three starter guides are published.

## Sources

- [public-quotes.md](data/public-quotes.md) — 62 verbatim public quotes from 20 Reddit threads and 7 Hacker News threads
- [tags.csv](data/tags.csv) — per-quote source, domain, audience role, role basis, thread ID, quote type, and theme tags
- [count_themes.py](scripts/count_themes.py) — reproducible script computing all counts in [findings.md](findings.md)
- [findings.md](findings.md) — ranked theme frequency table and cross-field analysis

## Evidence gaps

- **Zero live interviews:** All 62 quotes come from public Reddit and Hacker News threads; no 1-on-1 interviews or surveys with prospective readers have been run yet.
- **Unrepresented fields:** Healthcare/clinical, K-12/higher-ed teaching, and manufacturing/supply chain have no first-person quotes in this corpus yet, even though the subhead says "in any field."
- **Sparse explicit triggers:** Only 2 of 62 quotes directly describe a trigger event (#29, #43, both from builders); non-tech triggers and Decision criteria remain inferred or `(assumption)` until readers visit the launched guides.
- **Builder-coded voices inside the ICP:** In `In their words` above, 10 of 18 quotes come from `non_tech_user` voices and 8 come from `builder_or_vendor` voices (labeled per quote), and `Main pains` cites builders `#2`, `#30`, `#33`, and `#38` alongside non-tech users. Treat builder quotes as corroboration and mechanism explanations, not substitutes for non-technical phrasing.
- **Role inference and thread concentration:** 16 of the 26 `non_tech_user` roles are inferred from thread context rather than stated explicitly, and 6 of 27 threads supply 27 of 62 quotes (`count_themes.py`).
- **Redlib metadata limits:** All 55 Reddit quotes link to thread URLs with `date not shown` because Redlib exposes no comment permalinks or timestamps and direct Reddit JSON returned HTTP 403.
