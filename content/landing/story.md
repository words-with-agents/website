# Brand story: Words With Agents (homepage)

Based on: `product.md`, `features.md`, `pages/homepage/brief.md`, `research/icp.md`, `research/findings.md`, `research/data/*` (public quotes #1-108, usage), `competitors.md` (Doing it themselves, Doing nothing, What everyone already claims, The sentence), `proof/proof.md`, `manifesto-v24.md`. No `current.md` exists (no site yet). Gaps in the sources: no customer quotes, no testimonials, no survey, no measured result for any tool (proof.md claims 8, 9, 11 missing). Every quote below is from a person using something else or from a developer who built their own fix; none is a testimonial for us, and none may be shown as one.

## One-liner

> Your agent skips the rules that only live in a file, and the miss lands when you've stopped watching. Words With Agents builds open-source checks that come already written and fail when the agent gets it wrong, so what comes back is what you asked for, even when you weren't looking.

Alternative (not chosen), about the stance instead of the sentence:

> Every correction you repeat to an agent is a rule that hasn't moved anywhere it can be checked. Words With Agents builds the open-source checks that take it there, so you correct each mistake once.

Chosen: the first. It uses "The sentence" from competitors.md, speaks to the largest segment (31 of 108), and ends on the win. Limits: "fail" holds for vite-doctor only with `--max-warnings 0` (proof.md: Toned down), so copy must carry that flag or soften the verb. The name appears once, in the plan clause (the org name, not a product, so the manifesto's no-product-names rule for taglines holds).

## Character

- **Wants:** to hand work to an agent and trust what comes back without re-reading every line. (ICP: Impact, Critical Event; #66, #98, #85)
- **Motive:** confidence that the work is right while they aren't watching; time and limits are the permission slip. (ICP: Decision puts "it enforces something, not just describes it" first, and time/limits sit under Impact: #5, #45, #100.)
- **Who they become:** the developer whose project says no on its own, so a skipped rule never reaches production. Their team says: "I don't really have to review the code in PRs anymore." (grew from #98, #66, #72)
- **The win:** three scenes (pictures from the research direction, to be confirmed by Maxi in review):
  1. The agent runs for an hour with nobody watching, and the miss is caught before it matters, not "right when I had stopped watching". (#66)
  2. The session ends or compacts, and the rule that mattered is still a rule the next morning. (#4, #45, #104)
  3. A limit runs out, they move to another agent, and the same things still get refused. (#56, ICP: Critical Event)

## Problem

- **Villain:** a rule that only asks. It lives as words in a file and nothing fails when it's skipped. (Traced: pain is the ignored rule, 31 of 108; why it's ignored: "A rule in text is a request" #68, "Claude.md is just more context, not a rule" #61, "worked most of the time... Most of the time is not a guarantee" #66.)
- **External:** the same mistake comes back every session, and the fix is another paragraph. "A rule gets ignored, you add a paragraph, the file grows, other rules get weaker." (#65; ICP: Pain, 31 of 108)
- **Internal:** they can't stop watching. Weak: no quote states the feeling directly. Closest: "the misses showed up right when I had stopped watching" (#66), "It's supposed to. But it doesn't." (#60), and the relief on the other side in #98. Say "they can't look away" only as a reading of #66, not as their words. Survey question to add in lp-research: "What do you do while the agent is working, and what would let you do something else?"
- **Philosophical:** a rule you wrote down shouldn't depend on the agent's mood or on you watching. (Draft, from the manifesto: "Moving a proven fix into your project or shared tools is how everyone agrees." Decided without Maxi, see below.)

## Guide

- **Empathy:** "You wrote the rule down. The agent skipped it while you looked away."
- **Authority:** found claims only.
  - vite-doctor had 27,000+ npm downloads last week (npm, 4 Dec 2026); says "downloads", not "users", since CI and mirrors count (proof.md: claim 2, found with a limit)
  - A set of working tools, not one: vite-doctor, glosslint, loadsheet, readerly and others (proof.md: claim 3). Do not print a repo or package count until Maxi confirms (API shows 10 public repos, npm shows 8 packages; proof.md's "8 public repos, 6 on npm" disagrees with itself).
  - Free and open source, no account, no card (proof.md: claim 4; "MIT" only where GitHub shows it, see Gaps)
  - Writes down a stance: the manifesto, a document, not a result (proof.md: claim 5)
  - Not used: claims 1, 6, 7, 10 are weak, so they appear only as labelled "example project" output (see Plan). Claims 8, 9, 11 are missing and stay off the page. No testimonials, logos, or "trusted by" lines. Tools are weeks old except vite-doctor (since May 2026); do not imply a long record. The sentence is not used as authority.

## Plan

**Move the rule inward** (the manifesto's own phrase: "Move proven fixes inward")

1. Run a check on your project. One command, no account; vite-doctor needs no config, glosslint needs one glossary file (features.md; proof.md: claim 7, weak). Covers Nuxt, Vue, Vite and product words today; say so.
2. Read what it says. The failure names the line, the rule and the fix, and an agent-readable format hands the same to the agent (proof.md: runs 1 and 1d, on an example project, not a real one).
3. Make it fail where the agent can't skip it: CI or a pre-commit step. For vite-doctor, `--max-warnings 0` makes a warning exit 1; the default exits 0 (proof.md: run 1b, claim 10 weak).

**Promises:**

| Objection | Promise | Source |
|---|---|---|
| "yet another tool to install, yet another cognitive debt to pay" (Ruler quote 17; a quote about another tool, used only to state the objection) | Free, open source, no account, no card; one command | product.md: Offer; proof.md: claim 4 |
| Is following a commitment? | One click, can be undone | product.md: Offer |

Other top objections have no promise yet and are under Gaps.

## Calls to action

- **Direct:** "Follow on GitHub" → https://github.com/words-with-agents (page brief). Same text everywhere.
- **Secondary link (page brief):** read the manifesto.
- **Transitional:** `pnpm dlx vite-doctor .` for visitors on Nuxt, Vue or Vite who want to see a check first (features.md). Only for that group; it never sits beside the main button as an equal.

## Failure

- Making the same correction a third time, because the last one lived in a paragraph. (#46, #45)
- A rule that mattered skipped on something that hurt, while nobody was watching: server-only code with an API key in the client bundle, twice in a month. (#66, #85)
- "NEVER push to main" forgotten after the session compacts. (#4)
- Limits and tokens spent on rework. "it burns the weekly limit on rework". (#5)
- A rules file that rots: "Six months later half the rules in it are wrong". (#63)

## Success

- Nothing fails loudly at 11pm, because it failed at the PR. (#66, #98)
- The rules file gets shorter, not longer, and nothing breaks when a paragraph goes. (manifesto: "Simplify the outer levels"; picture, not a measured result, see proof.md claim 8)
- A new session starts, and the old mistake still gets refused. (#45, #104, #107)
- You change agents when a limit runs out, and the refusals come along. (#56)
- When the agent gets it wrong, the message says what is wrong, and the agent fixes it without you. (#47: "it says exactly what's wrong"; #72)
- You review the code that needs a person, not the code a check could have refused. (#98)

## Transformation

| | From | To |
|---|---|---|
| **Who they are** | The person who re-reads every diff and repeats the same correction | The developer whose project says no on its own |
| **Have** | A rules file that grows and that they half trust | Rules that fail when broken |
| **Feel** | They can't look away (reading of #66; weak) | Free to look away (#98) |
| **Average day** | Correct, add a paragraph, correct again | Fix a message that said what was wrong, move on |
| **How others see them** | The one who babysits agents | The one whose agent work holds up |

## Segments

| Segment | Trigger | Want | Problem they feel most |
|---|---|---|---|
| Daily agent users whose rules don't stick (primary) | The same correction a third time (#66, #67) | Look away and trust the PR | Rules ignored, forgotten, stale (31 of 108) |
| Builders who already moved rules into checks | A rule that held "most of the time" (#66) | Stop maintaining their own one-off fix | Hooks ignored or edited (#77, #82); noisy (#84) |
| Nuxt and Vue developers | A hydration mismatch, a silent missing component (#21, #22, #28) | Agents that stop guessing framework APIs | Specific, repeating mistakes (14 of 108; skewed by where we looked) |
| Several agents, clients, machines | A client on old instructions (#54), a new machine (#15) | The same refusals on every agent | Drift noticed too late (12 of 108) |

The page is written for the primary segment; the Nuxt segment has the strongest proof (vite-doctor) and probably needs its own page later.

## Messaging pillars

| Pillar | Feature | Serves | Proof | Answers |
|---|---|---|---|---|
| Rules that hold when you look away | vite-doctor, glosslint (features.md) | The want | proof.md: claims 1, 6 (weak: example project) | "my hook was directly blatantly ignored" (#77) |
| The failure says how to fix it | vite-doctor agent report and fix line | Internal problem; same mistake each session | proof.md: run 1d, claim 6 (weak) | "a hook can't give it that, it can only reject it afterwards" (#81; partly answered) |
| Nothing to set up first | `pnpm dlx vite-doctor .` | Less effort than building it | proof.md: claims 4 (found), 7 (weak) | "yet another tool to install"; "I'll build it myself" (18 of 108) |
| Checks other developers already run | vite-doctor on npm | Trust | proof.md: claim 2 (found, with a limit) | "why this and not my own script" (partial) |

Dropped: a "load less context" pillar (loadsheet; claim 11 missing). Revisit after one real run.

## Voice

- **Tone:** plain, specific, dry. One plain sentence beats two; no movement slogans (memory: org voice).
- **Words to use:** "rule", "check" (#40, #47, #73); "lint rule" (#47, #73); "the same mistake" (#46); "stopped watching" (#66); "skipped" (#66); "rework" (#5); "silently" (#57); "fails" where true.
- **Words to avoid:** "works with every agent", "one source of truth", "up to date", "always runs" (all claimed by competitors: What everyone already claims); "deterministic" as a lead (hooks' claim, though #73 and #75 say it); "everyone", "shared fix", "join the movement" (Maxi rejected, memory); "agent experience" (the tagline; it appears in none of the 108 quotes); "trusted", "loved", "catches what agents miss" (proof.md: Cut); product names in headlines (manifesto).
- **Headline patterns:**
  1. [Win] when you're not watching: "Work you can leave running."
  2. [What a rule becomes]: "A rule that fails when it's broken."
  3. [Old fix] vs [new fix]: "Stop adding the line. Add the check."

## Gaps

- Internal problem is weak: one close quote (#66). Add the survey question in lp-research.
- No outside voice about our tools exists. Don't fake one. Route: the two-question form in vite-doctor's output (ICP: Why they chose us).
- Four objections have no promise or proof: "a minimal 30-line rules file" (#83), noisy lint (#84), hard blocks stall the agent (#78), docs are enough (#32, #33). Measure (proof.md: claims 8, 9) or leave them off the page.
- The strongest claim (the check fails when the agent breaks the rule) is shown on a fixture I wrote, not a real project (proof.md: Missing).
- Licence facts: glosslint shows no licence on GitHub, loadsheet's `product.md` line says none but GitHub shows MIT; say "open source" only.
- Repo and package counts conflict across files; no count on the page until fixed.
- The win scenes are pictures from the research and not Maxi's confirmed view.

## Decisions taken without Maxi

- Core: want "trust what comes back without watching" (over "never correct twice", #45/#46, and "same setup across agents", #54). Reason: it shows up in the largest segment (31 of 108) and in #66, #98; the others stay in Segments.
- Villain: "a rule that only asks", not a tool category or a competitor. Reason: the hook, docs and sync tools are competitors and cannot be the villain; the cause the quotes agree on is the rule that nothing enforces.
- One-liner: the first option, built on The sentence. Reason: it was already chosen in competitors.md and is provable.
- Philosophical line drafted from the manifesto, not from a quote. Reason: it is a point of view; Maxi can change it.
- Plan named "Move the rule inward", taken from the manifesto. Reason: it is the org's own phrase, not a forced name.
- Transitional CTA: `pnpm dlx vite-doctor .` for Nuxt, Vue, Vite visitors only. Reason: the only existing small step.
- Authority and pillars use only found claims; weak ones appear as labelled example output or are marked weak.
- No Status line: Maxi asked to run through to the copy.

## Open for Maxi

- Win scenes and "who they become": do they feel right? Recommend: keep, edit the words.
- Philosophical line: yours, not research. Recommend: keep.
- Founder story beyond the manifesto and repo history: why you started, what changed for you. Recommend: two plain sentences; until then the page uses the manifesto only.
- Which real project can show a rule broken by an agent and caught (proof.md claim 1)? Recommend: your own Nuxt app.
- Repo and package counts, and licences for glosslint and loadsheet. Recommend: leave counts and "MIT" off until confirmed.
- May the page show the fixture output labelled "example project"? Recommend: yes.
