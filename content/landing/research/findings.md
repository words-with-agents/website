# Research findings: working with AI agents

Mined 2026-12-11 from 62 verbatim public quotes in [public-quotes.md](data/public-quotes.md), tagged in [tags.csv](data/tags.csv) and counted reproducibly by [count_themes.py](scripts/count_themes.py).

## Corpus coverage

- **Total quotes:** 62 across 27 unique threads (55 Reddit across 20 threads, 7 Hacker News across 7 threads from 2025-02 to 2026-12). Top 6 threads supply 27 of 62 quotes (`1xc50g6`: 6, `1xmksi0`: 5, `1y5g0av`: 4, `1xobkly`: 4, `1wo4ips`: 4, `1wiqouj`: 4).
- **By audience role (coded in `tags.csv`):**
  - `builder_or_vendor`: **34 / 62 (55%)** — developers, agent workflow builders, technical leads, or AI tool vendors.
  - `non_tech_user`: **26 / 62 (42%)** — active first-person practitioners in sales/CRM, customer success, product marketing, marketing, finance/accounting, HR, legal, academic research, UX design, and support operations. Of these 26 roles, **10 are stated** by the author and **16 are inferred** from thread context.
  - `refuser`: **1 / 62 (2%)** — PhD student refusing AI outright (#13), kept for honest objection evidence and excluded from active-user counts.
  - `recipient_observer`: **1 / 62 (2%)** — employee who received an AI-written HR email (#61), kept as first-person confidentiality/boundary evidence and excluded from active-user counts.
- **By `quote_type`:** `pain` (24), `what_changed` (24), `objection` (7), `situation` (5), `trigger` (2).
- **By domain:** operations/agents (20), academic/research (6), legal (5), sales/CRM (4), support ops (4), customer success (4), finance/accounting (4), enterprise/non-tech HN (3), product marketing (3), team ops (2), marketing (2), vendor lock-in (2), HR (2), UX design (1).

## Tag definitions

- `review_and_inspectability`: reviewing agent output, approving actions before send/save, or needing to see what happened quickly.
- `silent_failures_drift`: confident but wrong outputs, hallucinated citations/figures, missing parsed inputs, or quality degrading across steps/long chats.
- `narrow_scope_handoff`: deciding what to delegate vs. keep human, narrowing an agent to one job, or stopping end-to-end "do everything" setups.
- `checks_over_prompts`: verifying outputs outside the model (scripts, schemas, real examples, state checks) instead of writing longer prompts or trusting the model's "done."
- `permissions_reversibility`: drawing boundaries by reversibility, dollar/velocity caps, or separating drafting from sending/deleting/spending.
- `accountability_and_authorship`: personal liability, client/meeting responsibility, or protecting human voice/judgment ("my name is on it").
- `context_data_hygiene`: cleaning source data (CRM, docs), bundling context and good examples with instructions, or knowing what actually reaches the model.
- `non_tech_gap`: non-technical practitioners excluded by programmer framing, jargon, or lack of plain references to share.
- `privacy_confidentiality`: client privilege, training-data leakage, employee confidentiality, or bank/personal data exposure.
- `team_sharing_ownership`: sharing rules/workflows across teammates without context drift, stale versions, or unreviewed promotion.
- `recovery_idempotency`: handling timeouts, retries, and duplicate side effects.
- `vendor_lockin`: concern over hosted artifacts or workflows locked to one model vendor.

## Theme frequency (reproducible from `scripts/count_themes.py`)

| Rank | Theme | All quotes (n=62) | Non-tech users (n=26) | Builders/vendors (n=34) | Quote IDs |
| --- | --- | --- | --- | --- | --- |
| 1 | `review_and_inspectability` | 20 / 62 (32%) | 11 / 26 (42%) | 9 / 34 (26%) | #7, #8, #9, #16, #20, #21, #24, #25, #27, #29, #30, #36, #37, #38, #45, #46, #49, #56, #58, #60 |
| 2 | `silent_failures_drift` | 19 / 62 (31%) | 6 / 26 (23%) | 12 / 34 (35%) | #1, #2, #3, #4, #13, #17, #19, #26, #28, #29, #32, #33, #41, #46, #49, #55, #56, #57, #62 |
| 3 | `narrow_scope_handoff` | 18 / 62 (29%) | 8 / 26 (31%) | 9 / 34 (26%) | #1, #5, #6, #7, #9, #18, #24, #25, #26, #27, #28, #31, #37, #57, #58, #60, #61, #62 |
| 4 | `checks_over_prompts` | 16 / 62 (26%) | 2 / 26 (8%) | 14 / 34 (41%) | #2, #3, #4, #6, #15, #16, #17, #19, #22, #24, #26, #28, #33, #38, #41, #53 |
| 5 | `permissions_reversibility` | 14 / 62 (23%) | 4 / 26 (15%) | 10 / 34 (29%) | #5, #7, #8, #9, #10, #16, #20, #21, #25, #27, #31, #38, #44, #45 |
| 6 | `accountability_and_authorship` | 10 / 62 (16%) | 7 / 26 (27%) | 1 / 34 (3%) | #10, #11, #12, #13, #14, #35, #50, #58, #59, #61 |
| 7 | `context_data_hygiene` | 10 / 62 (16%) | 7 / 26 (27%) | 3 / 34 (9%) | #4, #8, #15, #22, #33, #51, #52, #53, #54, #55 |
| 8 | `non_tech_gap` | 5 / 62 (8%) | 1 / 26 (4%) | 4 / 34 (12%) | #32, #36, #42, #43, #44 |
| 9 | `privacy_confidentiality` | 5 / 62 (8%) | 3 / 26 (12%) | 1 / 34 (3%) | #12, #14, #34, #44, #61 |
| 10 | `team_sharing_ownership` | 5 / 62 (8%) | 3 / 26 (12%) | 2 / 34 (6%) | #39, #40, #51, #52, #54 |
| 11 | `recovery_idempotency` | 2 / 62 (3%) | 0 / 26 (0%) | 2 / 34 (6%) | #3, #23 |
| 12 | `vendor_lockin` | 2 / 62 (3%) | 0 / 26 (0%) | 2 / 34 (6%) | #47, #48 |

## Patterns that repeat across unrelated fields

1. **Silent plausibility hurts more than loud errors.**
   Practitioners in product marketing (#49), finance (#56, #57), legal (#33), research (#29), and operations (#2, #4) all describe the same failure: a step produces a fluent, confident output that misses a table, bends numbers, invents a citation, or passes a wrong fact down a chain. Some practitioners still blame model hallucination or inconsistency directly (#13, #49, #57), while builders note that reliability engineering matters "as much as the model itself" (#3) and that silent parsing bugs cannot be fixed by prompting alone (#33).

2. **Non-technical users lead with review, scope, accountability, and context — not external checks.**
   Among the 26 active non-technical users, the top concerns are reviewing/checking outputs (11/26, 42%), deciding what to hand off vs. keep human (8/26, 31%), personal accountability (7/26, 27%: "But Claude said so isn't getting anyone out of that", #50; "my name is on it", #35; "liability", #59), and bundling context/examples instead of bare prompts (7/26, 27%: #51–#55). By contrast, `checks_over_prompts` appears in 14 of 34 builder quotes (41%) but only 2 of 26 non-technical quotes (8%: #15, #53). Builders already know the "verify outside the model" discipline; non-technical users experience the failure and mostly fall back to manual line-by-line checking (#56, #58, #60).

3. **People draw the permission line by reversibility and name-on-the-line liability.**
   Sales (#7, #9, #10), legal (#35), finance (#58, #59), HR (#60, #61), product marketing (#50), and support ops (#24, #25, #27) converge on the same boundary: use agents to gather, sort, draft, and summarize; keep human judgment and explicit approval whenever money, deletion, sensitive human communication, or external liability is on the line.

4. **Saving a prompt without its context and a good example breaks team reuse.**
   Customer success and product marketing practitioners (#51–#55) independently report that saved prompts fail for teammates unless the required inputs, background context, and one good example travel with them — and that reusing old chats degrades quality as context gets polluted (#55).

## Phrases people actually use

- "roll of the dice" / "quietly breaks on step three" (#1)
- "something plausible and wrong poisons every step after it" (#2)
- "granting permission per action, not trusting or distrusting the agent as a whole" (#9)
- "Trust comes from constraints you can prove, not personality you write into the prompt" (#16)
- "agents got better the day i stopped making the prompts longer" (#22)
- "not allowed to grade its own homework" (#26)
- "A final approval only saves time if the result is easy to inspect" (#30)
- "confident, fluent and blind to the pricing schedule" (#33)
- "If my name is on it ... then it's my responsibility whether I read it or not" (#35)
- "they could chat about the work, but I couldn't tell in 30 seconds if the work actually happened" (#38)
- "make them checkable instead of prose the model has to remember" (#41)
- "AI is by programmers for programmers" (#42)
- "a really impressive-looking report that's wrong in ways you wouldn't even notice" (#49)
- "But Claude said so isn't getting anyone out of that" (#50)
- "save the context, not just the prompt" (#54)
- "Cannot trust their output on anything else more complex as it will bend figures to fit the outcome" (#57)

## Surprises and working hypotheses

- **Vendor lock-in is rare in unprompted complaints.** Only 2 of 62 quotes (both technical HN commenters, #47, #48; 0 of 26 non-tech users) raised Claude Artifacts lock-in, compared with 20 on review and 19 on silent failures. Lead the homepage with practical failure modes, not vendor lock-in.
- **Starter-guide alignment is a working hypothesis, not proof.** Because our search queries targeted reliability, review, and non-technical agent workflows, theme rankings reflect both real user pain and query selection. As a working hypothesis from this sample, the three planned starter guides (`Agent vs. chat: what to hand off, and what not to` on Question 1, `Checks over reminders` on Question 4, `Review on the artifact, not in the chat` on Question 5) address the top four themes, while `context_data_hygiene` (#51–#55, 27% of non-tech quotes) is strong enough that Question 2 ("What it knows, and must never see") should be next after launch.
- **No quote specifically contrasts "reviewing on an artifact vs. inside a chat."** Quotes #30, #38, #46, and #49 establish that review fails when outputs are hard to inspect quickly or hidden behind a chat/tab, but the specific artifact-vs-chat framing is a hypothesis from our product model rather than verbatim user phrasing.
- **Non-engineers resist heavy technical ceremony.** Lawyers reject concepts like "cryptographic proof" (#36), and marketers reject "15 tabs" of fragmented tools (#62). Plain checklists, bounded inputs, and clear examples beat abstract governance jargon.
