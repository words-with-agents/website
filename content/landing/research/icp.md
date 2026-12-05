# Ideal Customer Profile: Words With Agents

Based on: 108 public quotes collected 2026-12-04 (GitHub issues 20, Hacker News 23, Reddit 35, X 22, Discord 8; `data/public-quotes.md` #1–59, `data/public-quotes-2.md` #60–108) and npm and GitHub usage (`data/usage.md`). No survey, no analytics, no words from the org's own users yet. Quotes about other tools (hooks, sync tools, linters, llms.txt) come from the people who use those tools, not from ours. The 13 Nuxt quotes all reply to one question Maxi asked on X, so that theme is over-represented.

Counts are quotes out of 108; one quote can count in more than one theme. "(assumption)" marks what no quote or number shows.

## Primary ICP

| | |
|---|---|
| **Who** | A developer who codes with Claude Code, Codex or Cursor every day and keeps a CLAUDE.md or AGENTS.md that the agent doesn't follow (31 of 108). |
| **Situation** | Agents write most of the code. They correct the same mistakes by hand each session and grow the rules file after each miss (31 of 108). Many run more than one agent or machine (12 of 108). |
| **Main pains** | Rules get ignored, forgotten after compaction, or go stale (31 of 108). Rules, tools and docs fill the context before work starts (13 of 108). Failures are silent: the agent reports success (7 of 108). |
| **Trigger moments** | A rule that mattered was skipped while they weren't watching; the session ended or compacted and the fix was lost; a limit ran out and they switched agents (9 of 108). |
| **How they decide** | They try more words first (a longer rules file, a skill, a prompt), then move the few rules that keep breaking into something that runs: a lint rule, a hook, a pre-commit check (19 of 108). Many build that check themselves (18 of 108). They pick a tool alone, from a post, a README or a dependency (assumption). |

## Segments

Four segments. The earlier list had five; MCP server maintainers are folded into the multi-agent segment, because their pain (per-client behaviour, tool schemas filling context) is the same setup problem seen from the server side.

### Daily agent users whose rules don't stick (primary)

- **Who:** heavy Claude Code, Codex or Cursor users, solo or on a team (31 of 108, the largest group).
- **Trigger:** the same correction for the third time, a rule skipped on something that hurt (#66, #67), or the rules file growing past what anyone trusts (#63, #64, #65).
- **Main pain:** time and limits spent on rework (8 of 108). "it burns the weekly limit on rework" (#5).
- **Where they come from:** Hacker News, r/ClaudeAI, r/ClaudeCode, r/codex, r/cursor and GitHub issues on the agents themselves, where the quotes are (public quotes). Whether they reach our tools: unknown (assumption).

### Builders who already moved rules into checks

- **Who:** developers who hit the same pain and wrote a lint rule, hook, sync tool or config linter, often posting it (18 of 108 built their own fix; 19 of 108 describe moving a rule into a check; the groups overlap).
- **Trigger:** a rule held "most of the time", and the miss came "right when I had stopped watching" (#66).
- **Main pain:** keeping their own fix alive; hooks that agents ignore or edit (#77, #82); deciding which rules deserve a hard block (#78).
- **Where they come from:** Show HN posts, Reddit posts about hooks, X posts (public quotes). They agree with the org's approach before reading it, and they are also the alternative: "I'll build it myself" (assumption).

### Nuxt and Vue developers

- **Who:** developers whose agents guess framework APIs from stale memory: useFetch vs $fetch, SSR, auto-imports, Nuxt UI slots (13 of 108, plus one Next.js team, #85).
- **Trigger:** a hydration mismatch or a component group that silently doesn't render (#21, #22, #28).
- **Main pain:** mistakes that are specific and repeat, so docs lookups help some of them and not others (#32, #33 vs #34).
- **Where they come from:** Maxi's X audience and the Nuxt Discord (public quotes); vite-doctor's 27,757 npm downloads a week (`usage.md`), though most of those likely run it without meeting the org (assumption).

### People running several agents, clients and machines

- **Who:** developers who use more than one harness or machine, and MCP server maintainers whose tools behave differently per client (config drift 12 of 108, MCP per client 7 of 108, context bloat from tools 13 of 108; they overlap).
- **Trigger:** a client still on old instructions or an old schema (#54, #20, #86), a new machine that starts "amnesiac" (#15), a tool that silently drops out of one client (#88).
- **Main pain:** copying the same setup by hand and not noticing drift until something breaks (#86).
- **Where they come from:** r/mcp, GitHub issues on agent and MCP tools, HN (public quotes). fleetrc, skillrc, fleethosts, is-mcp-ok and loadsheet serve them; their downloads are small (`usage.md`: 261 to 933 a week).

## SPICED

### Situation
- Agents write most new code; one team says "most new features come from agents" on a 200-route app (#85).
- They keep instructions in CLAUDE.md, AGENTS.md, memories and skills, often in several places (#18, #54, #64).
- Many switch agents when a limit runs out (#56, #97).

### Pain
- Rules are requests, not guarantees: "Claude.md is just more context, not a rule" (#61). (31 of 108)
- Rules files rot: "Six months later half the rules in it are wrong" (#63).
- Context fills before work starts: "schemas alone can eat 50k+ tokens before the agent does anything useful" (#52). (13 of 108)
- Agents guess framework APIs: "Agents write props/slots from stale memory" (#21). (14 of 108)
- Setups drift across agents and machines: "Two weeks later Cursor was still running on old instructions." (#54) (12 of 108)
- Failures are silent: "it just silently ignores the skill" (#57). (7 of 108)
- CLIs and tools are written for people, and agents guess from help text (#93, #94). (5 of 108)

### Impact
- Lost hours: "I kept losing the same hour to Claude Code" (#45); "Spending hours explaining my codebase structure" (#58).
- Spent limits and tokens: "it burns the weekly limit on rework" (#5); "an insanely high initial context of 50-60k" (#100).
- Risk: server-only code with an API key in the client bundle, twice in a month (#85); "NEVER push to main branch" forgotten after compaction (#4).
- No numbers for our own users' impact yet (assumption).

### Critical Event
- A skipped rule causes real damage while they weren't watching (#66, #67, #85).
- The session ends or compacts and the fix is lost (#4, #45, #104).
- A limit runs out and they move to another agent that doesn't have the setup (#56).
- A new machine, client or container (#15, #90).

### Decision
- **How they decide:** first more words (longer rules, a skill, a prompt), then a check for the few rules that keep breaking (19 of 108), often self-built (18 of 108). Discovery through HN, Reddit, X and READMEs; dependencies bring tools in without a choice (assumption, from `usage.md`: readerly's downloads mostly come as a dependency).
- **What they decide on**, in order (assumption, from the quotes' emphasis):
  1. It enforces something, not just describes it (#73, #75, #103).
  2. It doesn't stall the agent with blocks (#78).
  3. It costs nothing in context until it fires (#47).
  4. It works across Claude Code, Codex and Cursor (#86, #87).
  5. Less setup than building it themselves (#83).

## Objections

| Objection | What answers it |
|---|---|
| "after adding nuxt and nuxt ui llms.txt and mcp tools, agents do much better" (#32, also #33) | Docs help the agent look things up; the same audience reports mistakes docs don't stop (#34). Needs proof in step 4: a before/after with vite-doctor on a real Nuxt app. |
| "a minimal 30-line rules file and direct, iterative prompting" (#83, also #80, #101) | Small rules files still get skipped (#62). Needs proof: how many lines our tools take out of a rules file. |
| "my hook was directly blatantly ignored" (#77), "agents can edit git hook definitions to slip through" (#82) | A failing check outside the agent, in CI, is not the agent's to skip (#75). Needs proof: which tools run in CI. |
| "make every rule a hard block, and your agents spend the day stuck" (#78) | Open: we have no answer yet. Step 4 should show which checks warn and which block. |
| "Our local environments had Git hooks long before agents" (#79) | Fits the org's approach; the tools are checks you put in hooks or CI, not a new place (assumption). |
| "a hook can't give it that, it can only reject it afterwards" (#81) | Open: tools that give the agent context before it writes (readerly, vite-doctor's report) may answer it; needs proof. |
| "13 of the 26 default to off" (#84): agent lint rules are too noisy | Open: needs our false-positive numbers for glosslint and vite-doctor. |
| "I'll build it myself" (18 of 108 did) | Open: what a maintained, shared tool gives over a one-off (assumption). |

## Fit signals

| Good fit | Poor fit |
|---|---|
| Uses an agent daily and has a rules file the agent skips | Uses an agent now and then, with no rules file (assumption) |
| Has already turned a rule into a lint rule, hook or CI check | Wants only better prompts or a bigger rules file (#83) |
| Runs Nuxt or Vue with Vite | Framework the tools don't cover (assumption) |
| Runs two or more agents or machines, or maintains an MCP server | One agent on one machine, no MCP servers (assumption) |
| Treats CI as the place where rules hold (#75) | Expects the agent to follow every rule on its own (#74) |

## In their words

Verbatim, attributed by role.

### Pain
> "It's supposed to. But it doesn't. If you have very clear instructions to do something it will still ignore it. No matter how good and clear your Claude.md file." (r/ClaudeAI commenter, #60)

> "they'd make a mistake, I'd correct them, and later they'd make the exact same mistake again. The instruction files (CLAUDE.md, AGENTS.md) are supposed to solve this, but maintaining them manually is tedious and I'd always forget to update them." (developer who then built a tool, #46)

> "A rule gets ignored, you add a paragraph, the file grows, other rules get weaker." (r/ClaudeCode poster, #65)

> "Agents write props/slots from stale memory" (Nuxt dev, #21)

> "Every time I updated one I forgot the others. Two weeks later Cursor was still running on old instructions." (developer who then built a tool, #54)

> "Every time I start a new session, my agent has to re-learn what everything in my project it from scratch." (developer using coding agents, #107)

### Trigger moments
> "They worked most of the time, which is the problem. Most of the time is not a guarantee, and the misses showed up right when I had stopped watching." (developer who moved rules into hooks, #66)

> "Claude Code works great for the first hour. Then it forgets the rules I gave it at the start." (Claude Code user, #104)

> "It would finally work out why a test was flaky or how our staging database wanted to be connected to, and then the session ended. Next week, different file, same problem, and it started from zero." (Claude Code user, #45)

### What changed
> "A prose rule costs tokens in every session, whether the task needs it or not, and the agent can still skip it. A lint rule costs nothing until it's broken, and then it says exactly what's wrong." (developer who then built a tool, #47)

> "A rule in text is a request. A hook is a door" (r/ClaudeAI commenter, #68)

> "If you have strict guidelines, make them machine-executable so that the agents can run it and figure what has gone wrong." (r/codex commenter, #72)

> "at this point in the codebase and with claude there's so many eslint rules, tests, agent rules, agent reviews, etc, that I don't really have to review the code in PRs anymore." (solo developer, #98)

### Why they chose us
No customer quotes yet. No one in the 108 quotes names vite-doctor, glosslint, loadsheet, readerly, is-mcp-ok, fleetrc, skillrc or fleethosts, and the org's repos have no outside issues. To get them: a two-question form linked from vite-doctor's CLI output and README ("what made you add it?", "what did it catch?"), or read replies when a tool is posted (assumption about what will work).

## Sources

- `research/data/public-quotes.md` (#1–59: GitHub, X replies to Maxi, Hacker News)
- `research/data/public-quotes-2.md` (#60–108: Reddit via Executor, Discord read only, X)
- `research/data/usage.md` (stars and npm downloads, 2026-12-04)
- `research/findings.md`
