# Brand story: Words With Agents

**Status: draft** *(awaiting Maxi's confirmation after Step 7 delivery)*

Based on: `product.md`, `features.md`, `pages/homepage/brief.md`, `research/icp.md`, `research/findings.md`, `competitors.md`, and `proof/proof.md` (all updated 2026-12-11). Missing inputs: zero direct reader interviews, zero customer testimonials, founder bio unverified with Maxi, and starter guides/Discord/public site are launch-gated (`proof.md` Claims 2b, 5, 6, 8).

## One-liner

Two candidate options (Option 1 provisionally selected for Step 7; both written in launch tense because starter guides are launch-gated):

- **Option 1 (provisionally selected):**
  > People in sales, finance, marketing, research, and operations who hand recurring work to an AI agent keep catching silent mistakes too late. Words With Agents will put the habits for handoffs, outside checks, and fast review into one short, open manual, so you can delegate real work and stand behind what comes back.
- **Option 2:**
  > Non-engineers using Claude or ChatGPT on multi-step work keep getting stuck between fragile prompts and developer docs. Words With Agents will organize the working habits for handoffs, checks, review, and shared context into short, account-free guides so recurring work runs reliably without redoing it by hand.

## Character

- **Wants:** Hand off recurring, multi-step work and trust the result enough to put their name on it without redoing the job by hand (ICP: Impact, What changed #24, #31, #37, #38, #58).
- **Motive:** Status and accountability first (being the person whose work holds up in a client meeting or review without embarrassing misses — #29, #35, #50, #59); saving time is the permission slip (#10, #58) *(decision priority inferred — assumption, ICP: Decision)*.
- **Who they become:** The colleague whose recurring work runs predictably every week and whose deliverables hold up under scrutiny (#24, #31, #37, #54, #58).
- **The win:**
  - Opening a morning summary or client prep, checking what happened and where every number came from in one quick scan, and signing off without rebuilding it from scratch (grew from #30, #38, #54, #58).
  - Handing a repeatable workflow to a teammate and watching it work on their first try without context breaking or someone inventing a rival version (grew from #51, #52, #54).
  - Walking into a meeting confident that nothing left their desk unchecked and nothing went out with their name on it unseen (grew from #10, #35, #50).

## Problem

- **Villain:** Running multi-step agent work like an open chat box instead of building checkable habits around it (traced from ICP: Pain & What changed #2, #22, #33, #38, #41, #49, #54, #55).
- **External:** Multi-step runs quietly return plausible, confident errors — bent numbers, missing contract tables, fabricated citations, or degraded context — and verifying the output takes almost as long as doing the job yourself (`review_and_inspectability` 20/62 quotes, 11/26 active non-tech; `silent_failures_drift` 19/62 quotes, 6/26 non-tech; `narrow_scope_handoff` 18/62 quotes, 8/26 non-tech — `findings.md`).
- **Internal:** Embarrassment, frustration, and exposure when their own name is attached to fluent output they cannot trust: *"That was the embarrassing moment: I had built a machine for confidently lying to me and called it productivity."* (Inferred role: research workflow builder, #29); *"And when it's wrong you're the one who has to explain it in the meeting. But Claude said so isn't getting anyone out of that."* (Inferred role: product marketer, #50); *"It was underwhelmingly awful for me, like I still had to do it all myself in the end."* (Inferred role: marketer, #62).
- **Philosophical:** You should not have to be a programmer — or burn weeks learning by trial and error — to hand work to an agent safely and know that what comes back is right (drafted from #42, #43, `brief.md`; confirm with Maxi).

## Guide

- **Empathy:** "When a seven-step draft looks polished and turns out wrong in a meeting, 'the AI wrote it' does not get anyone off the hook." (Grounded in #35, #49, #50.)
- **Authority:** *(Strictly `found` claims from `proof.md` only.)*
  - Backed by 11 non-placeholder MIT-licensed open-source packages live on npm (9 at `0.1.0` or later) and 12 non-placeholder public MIT tool repositories under `github.com/words-with-agents` (`proof.md`: Claim 1, Claim 2a, Numbers rows 1–2).

*(Conflict & gap note: `product.md` and `brief.md` state the free, account-free manual and three starter guides as the launch offer, while `proof.md` marks Claims 2b, 5, 6, and 8 as `missing (launch-gated)`, and the founder bio at `proof.md:48-52` is pending Maxi's verification. Authority above therefore relies only on Claims 1 and 2a.)*

## Plan

1. Pick the question you are stuck on from the seven-question map — starting at launch with handoffs, checks, or review (`features.md`, `brief.md`; launch-gated).
2. Read one short, plain-language guide and apply the boundary or check inside the tool you already use, with no account and no course sequence (`features.md`, `product.md`; launch-gated).
3. Reach for an inspectable MIT open-source tool only when written rules stop being enough, or bring your field case to Discord to sharpen the next guide (`features.md`, `proof.md` Claim 1; Discord launch-gated).

**Promises:**

| Objection | Promise | Source |
|---|---|---|
| "AI is by programmers for programmers." (#42) / jargon (#36) | Plain language first, indexed by everyday operational questions, with technical detail only after the core idea. | `brief.md:34`, `features.md` (planned) |
| "Cannot trust their output on anything else more complex as it will bend figures to fit the outcome." (#57) | Every guide treats human accountability, reversibility boundaries, and external checks as the craft — never promises unattended autonomy. | `features.md`, `brief.md` |
| "still jumping between 15 tabs and very haphazard workflow." (#62) | Free, open access with no account and no paywall; guides say plainly when staying in Claude or ChatGPT is enough, and link MIT open-source tools only where they help. | `product.md: Offer`, `proof.md: Claim 2a` (site 2b launch-gated) |

## Calls to action

- **Direct:** "Read the guides" → `#features` (opens a published starter guide at launch; shows working outline in pre-launch preview) (`brief.md:16`).
- **Transitional:** "Join Discord" → community discussion per guide and field cases (`brief.md:17`; launch-gated until invite URL exists).

## Failure

- Silent errors slip into a polished report, contract read, or research digest and surface only when a colleague or client asks a question (`competitors.md: Doing it themselves`, ICP #29, #33, #49, #50).
- Checking outputs takes as long as redoing the work by hand, so the workflow gets abandoned or restricted to trivial email rewrites (`competitors.md: Doing nothing`, ICP #24, #46, #57, #62).
- Unbounded runs cause avoidable cash loss or data exposure — like `$133 in 21 unwanted calls` before setting a cap, or sensitive client/employee details pasted into the wrong place (`competitors.md: Doing it themselves`, ICP #16, #34, #44, #61).
- Working setups stay trapped in old chats where context degrades over time, and teammates keep rebuilding incompatible versions (`competitors.md: Doing it themselves`, ICP #51, #54, #55).

## Success

- Recurring research, triage, commentary, and prep run inside narrow lanes while you stay in charge of judgment and external communication (ICP #9, #24, #37, #58).
- You glance at a finished draft or record, confirm what changed and where every source came from, and approve it in one calm review instead of rereading a long transcript (ICP #17, #30, #38, #56).
- Nothing leaves your desk with your name on it until you have inspected the exact draft or result that will be sent (ICP #10, #21, #25, #35).
- A check catches drift or missing inputs early and stops the run loudly instead of passing a confident mistake down the chain (ICP #2, #19, #28, #41).
- When you hand a recurring task to a teammate, the context, tone rules, and one concrete example of "done" travel together so it works on their first run (ICP #22, #52, #53, #54).
- You know exactly what stays human, what can run with a hard cap, and when plain chat is already enough (ICP #9, #16, #31, #60).

## Transformation

| | From | To |
|---|---|---|
| **Who they are** | Someone babysitting unpredictable runs or stuck redoing AI drafts by hand | The colleague whose delegated work runs predictably and holds up under scrutiny |
| **Have** | Scattered old chats, fragile prompts, and plausible outputs nobody trusts | Narrow, repeatable handoffs with bundled context and fast ways to verify what happened |
| **Feel** | Uneasy and exposed whenever a deliverable carries their name | Calm and accountable, knowing what the agent touched and what they signed off on |
| **Average day** | Re-explaining context, re-checking every line, or shutting broken workflows off | Spending time on judgment and decisions while bounded steps handle the repetitive prep |
| **How others see them** | Someone either fighting half-baked AI slop or avoiding agents altogether | Someone who gets real leverage from agents without ever blaming a tool for a mistake |

## Segments

| Segment | Trigger | Want | Problem they feel most |
|---|---|---|---|
| Solo domain practitioners (marketing, finance, sales, HR, legal, research) | `(inferred from pain)` Catching a confident wrong report, bent figure, or sloppy draft attached to their name (#49, #50, #57, #59) | Delegate recurring prep and stand behind every deliverable without redoing it by hand | Silent errors and slow line-by-line checking (#49, #56, #58, #62) |
| Team leads sharing workflows across colleagues | Teammates running a saved prompt on half the context and getting broken results (#51, #52, #54) | Share working setups and corrections so the whole team stays consistent | Context drift, incompatible copies, and unreviewed rule changes (#39, #40, #51, #54) |
| Technical practitioners sharing guides with non-technical peers | Being asked how to run business processes with agents and having no plain article to send (`n=1`, #43; jargon gap #36, #42) | Hand non-technical teammates a plain reference they can apply without learning code | Programmer-only agent docs that non-engineers bounce off (#36, #42, #43) |

## Messaging pillars

| Pillar | Feature | Serves | Proof | Answers |
|---|---|---|---|---|
| Hand off the right slice of work, and keep human judgment where it counts | Starter guide 1: *Agent vs. chat: what to hand off, and what not to* + Seven-question map (`features.md`) | Want + `narrow_scope_handoff` (18/62) | **Missing / launch-gated** (`proof.md`: Claim 5; problem backed by `findings.md` 8/26 non-tech) | "Cannot trust their output on anything else more complex as it will bend figures to fit the outcome." (#57) |
| Catch silent mistakes outside the model instead of writing longer prompts | Starter guide 2: *Checks over reminders* (`features.md`) | `silent_failures_drift` (19/62) + `checks_over_prompts` (16/62) | **Missing for guides** (`proof.md`: Claim 5 launch-gated; Claim 1 MIT tools found for developers, not proof of non-engineer outcomes) | "You cannot prompt your way out of that" (#33; echoed #22, #41) |
| Inspect and steer outputs fast, before your name goes on them | Starter guide 3: *Review on the artifact, not in the chat* (`features.md`) | `review_and_inspectability` (20/62) + `accountability_and_authorship` (10/62) | **Missing / launch-gated** (`proof.md`: Claim 5) | "A final approval only saves time if the result is easy to inspect." (#30; echoed #38) |
| Keep what worked — context, examples, and shared rules — outside disposable chats | Question 2 & 6 map + repeatable guide structure + open tools where they help (`features.md`) | `context_data_hygiene` (10/62, 7/26 non-tech) + `team_sharing_ownership` (5/62) + `brief.md:29` ("where you keep what worked") | **Missing for guides** (`proof.md`: Claims 5 & 6 launch-gated; Claim 1 MIT tools found for developers, not proof of non-engineer outcomes) | "save the context, not just the prompt" (#54; echoed #51, #62) |

## Voice

- **Tone:** Calm, direct, grounded.
- **Words to use:** hand off (`brief.md`, #59), check / checkable (#2, #17, #19, #38, #41), silent failure / quietly breaks (#1, #2, #4), plausible and wrong (#2, #29), easy to inspect (#30), permission per action (#9), my name is on it (#10, #35), save the context (#54), narrow job (#24, #37), craft (`brief.md`, locked H1).
- **Words to avoid:** "free AI education" / "organized around the problems you face" / "practical guide" (`competitors.md: What everyone already claims`), "set and forget" / "one-shot" hype (rejected in #37, #49, #59), unexplained developer jargon in top-level copy (`evals`, `progressive disclosure`, `subagents`, `MCP`, `cryptographic proof`, `posix pipe` — #36, #42, `brief.md:34`).
- **Headline patterns:**
  1. `[Reframe the craft]`: "Working with agents is a craft." *(locked by Maxi)*
  2. `[Challenge the default blame]`: "Most mistakes with agents have nothing to do with the model." *(locked by Maxi — editorial thesis, see `proof.md` Claim 4)*
  3. `[Concrete shift from villain to habit]`: "Stop reminding the agent. Check the output outside it."

## Gaps

- **All four messaging pillars depend on launch-gated Claim 5:** None of the three starter guides or Question 2/6 guides are published yet (`proof.md` Claims 5 and 6). Keep preview copy honest until launch, and never cite developer npm packages (Claim 1) as proof of non-engineer guide outcomes.
- **Founder authority is unverified:** `proof.md:48-52` Founder story is pending Maxi's sign-off on exact bio phrasing, so it is kept out of Authority until confirmed.
- **Motive priority is an assumption:** Ranking status/accountability ahead of time saved is inferred from #29, #35, #50, #59 rather than measured in live user interviews.
- **One-liner and philosophical line need Maxi's sign-off:** Both stay in draft until Maxi confirms.
