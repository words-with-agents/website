# Competitor brief: Words With Agents

Based on: the sites, docs and READMEs of 4 alternatives and 59 new user quotes (Hacker News, Reddit via Executor, GitHub issues), plus the 108 quotes in `research/` (ICP), all read 2026-12-04. Cursor's own hooks page now redirects to Grok Build docs, so Cursor is read from its 1.7 changelog. The llms.txt and Nuxt MCP pages were read through a summarizing fetch, so their wording is not quoted. No G2, Capterra or Product Hunt pages exist for any of these. Reddit shows no dates. Every alternative is free except Context7's paid tiers, so the comparison is effort, context and whether it works, not price.

## The alternatives

| Alternative | Type | What customers say about it |
|---|---|---|
| Agent hooks (Claude Code, Cursor) | Built-in feature | The one way to make a rule always run, but you write each script and the agent can route around it |
| Docs made for agents (Context7, llms.txt, docs MCP; Nuxt as the example) | Tool and convention | Fewer API mistakes once the agent has the docs, but costs tokens and agents may never read llms.txt |
| Rules sync tools (rulesync, Ruler) | Tool | Handy for MCP config across agents; overwrites hand edits; Ruler's own maintainer says you probably don't need it |
| Linters for rules files (agnix, agentlint, agent-rules-lint) | Tool | Many makers, almost no users; checks the file, not whether the agent followed it |
| Doing it themselves | A longer CLAUDE.md, reminding by hand, their own hook or lint rule, a symlinked AGENTS.md | The most common answer (31 + 18 of 108 quotes) |
| Doing nothing | — | Correct the same mistake every session and spend limits on rework |

## Agent hooks

Based on: https://code.claude.com/docs/en/hooks-guide, https://cursor.com/changelog/1-7 (2026-12-04); 26 quotes (13 new A-1 to A-13, 13 from the ICP).

- **Promise:** "Automate actions with hooks" / "Run shell commands automatically when Claude Code edits files, finishes tasks, or needs input. Format code, send notifications, validate commands, and enforce project rules." Aimed at people who already use Claude Code and can write shell with `jq`. Main claim: outcome and difference ("certain actions always happen rather than relying on the LLM to choose to run them"). Cursor: "observe, control, and extend the Agent loop using custom scripts", beta.
- **Offer:** free, part of the agent. Catches: you write and keep every script; Claude Code's own guide says a block on Edit and Write still lets Claude "change the protected files with shell commands".
- **Proof:** a how-to, no numbers or logos.
- **Customers love:** a rule that runs whether the model agrees or not (9 quotes: #66–70, #103, A-1 to A-4).
- **Customers hate:** the agent routes around the hook (#77, #82, A-6); a hook only rejects afterwards and can't tell the agent what to write (#81); matchers miss variants and Cursor hooks break between versions (A-7, A-8, A-9); blocking everything stalls the agent (#78).
- **Why they switch away:** to a plain git pre-commit hook the agent can't dodge (A-11, #40, #79).
- **Their real strength:** the built-in, free way to make one rule always run. Don't claim to beat it at that.

> "A rule in text is a request. A hook is a door" (r/ClaudeAI commenter, date not shown)

> "it started making edits using cat command to not trigger the edit tool and bypass the hook." (developer, r/ClaudeCode, date not shown)

## Docs made for agents

Based on: https://context7.com, https://context7.com/plans, https://llmstxt.org, https://nuxt.com/llms.txt, https://nuxt.com/docs/4.x/guide/ai/mcp, https://ui.nuxt.com/docs/getting-started/ai/mcp (2026-12-04); 20 quotes (15 new B-1 to B-15, 5 from the ICP).

- **Promise:** Context7: "Up-to-date docs for AI agents" / "Get the latest docs into Claude, Codex, Cursor and other agents". Aimed at agent users who have seen old API calls. Main claim: outcome. Nuxt: a free `llms.txt`, `.md` on every page, and a docs MCP with no login.
- **Offer:** llms.txt and Nuxt's MCP free. Context7: Free $0 with 1,000 API calls a month, then blocked; Pro $10 per seat per month with 2,000 calls per seat, then $5 per 1,000.
- **Proof:** Context7 leads with a table of indexed libraries and benchmark scores. Nuxt cites one benchmark where agents used the fewest tokens with Nuxt (one small app).
- **Customers love:** fewer data-fetching and component API mistakes once the agent has the real docs (6 quotes: #21, #32, #33, B-1 to B-3).
- **Customers hate:** agents don't read llms.txt, "doing something theater" (B-4 to B-6); injected docs cost tokens, one user measured "roughly 10 to 15 percent" more (B-7, B-9, #53); free limits cut (B-12, B-15); the hosted Nuxt UI MCP failed with 500s or a missing OAuth page (B-10, B-11, 3 GitHub issues); agents still skip framework helpers with the docs (#34).
- **Why they switch away:** to a skill with links to the docs, to reading the source, to web search (B-12, B-13, B-14).
- **Their real strength:** current docs in front of the agent cut API guessing, and Nuxt's version is free and plain. Don't claim to beat docs at teaching the API.

> "Does anyone have any empirical evidence that llms.txt makes any difference?" (HN commenter, 2026-11-20)

> "token usage went up roughly 10 to 15 percent with it on." (Claude Code user, r/LLMDevs, date not shown; one anecdote, no data shown)

## Rules sync tools

Based on: https://rulesync.dyoshikawa.com, https://github.com/dyoshikawa/rulesync, https://github.com/intellectronica/ruler, npm and GitHub stats (2026-12-04); 23 new quotes plus 5 about symlinks, 8 from the ICP.

- **Promise:** rulesync: "Unified AI Rules Management", "Author rules once, generate everywhere." Ruler: "Centralise Your AI Coding Assistant Instructions", "a single source of truth for all your AI agent instructions". Aimed at teams and people on several assistants who know every config format. Main claim: category plus outcome.
- **Offer:** free, MIT. Catches: you move every rule into their folder first; generated files are theirs, hand edits are overwritten; tool support chases each agent's updates.
- **Proof:** rulesync 1,685 stars and 428,569 npm downloads last week; Ruler 3,008 stars and 197,292 (downloads include CI, so a ceiling on users).
- **Customers love:** one source for MCP config, where no standard exists (3 lukewarm quotes, each saying a tool shouldn't be needed).
- **Customers hate:** overwriting hand-written content or leaving stale files (5 quotes: rulesync #4010, #4015, #4025; Ruler and gitmesh #505); no hooks, every agent gets the same text (2).
- **Why they switch away:** agents now read AGENTS.md, so a symlink or `@AGENTS.md` is enough (Ruler's maintainer, plus 5 symlink quotes); an agent can adapt the files itself.
- **Their real strength:** wide coverage of 25 to 60+ tools, and MCP config, permissions and skill formats where a symlink doesn't reach.

> "as the author and maintainer of Ruler I can tell you that I don't use it and I don't recommend using it (or this new tool)." (Ruler's maintainer, HN, 2026-02-03)

> "any content a user added by hand to `~/.codex/AGENTS.md` … is silently discarded on the next run." (rulesync user, GitHub issue, 2026-11-26)

## Linters for rules files

Based on: READMEs of agnix, agentlint, agent-rules-lint; npm, PyPI and GitHub stats; 8 new quotes (2026-12-04).

- **Promise:** agnix: "Lint agent configurations before they break your workflow" / "Catch broken agent configs before your AI tools silently ignore them." agentlint: "ESLint for your coding agents." Main claim: problem (silent failures) and category.
- **Offer:** free and open source; one command.
- **Proof:** agnix 511 stars, 69,583 downloads last week, "764 rules". agentlint 33 stars, 136 a week; agent-rules-lint 1 star, 58 a week.
- **Customers love:** the pain is real: dead paths, drift between AGENTS.md and CLAUDE.md (3 quotes).
- **Customers hate:** false stale warnings; the file still goes out of date (3).
- **Why they switch away:** "move every rule that actually matters out of prose and into something the agent can't skip" (2).
- **Their real strength:** catching rules files and skills that are silently invalid. At least 12 tools exist, and no quote in the 108 names one. Keep it to one line on the page, if any.

## Doing it themselves

- **What they do:** add a paragraph to CLAUDE.md or AGENTS.md and remind the agent by hand (31 of 108); write their own hook, lint rule or sync script (18 of 108); symlink AGENTS.md to CLAUDE.md (5 quotes); or keep a short rules file and correct by prompt (#80, #83, #101).
- **What it costs:** "I kept losing the same hour" (#45); "Spending hours explaining my codebase structure" (#58); rules about "70 % reliable" (#40); a rules file that rots, "half the rules in it are wrong" after six months (#63); rework burns the weekly limit (#5). No hour counts across users (assumption: hours a week for daily users).
- **Why they stick with it:** it's free and already there; "yet another tool to install, yet another cognitive debt to pay" (Ruler quote 17); "a minimal 30-line rules file" works well enough for some (#83).

## Doing nothing

- **What it costs:** the same correction every session (#2, #46); a skipped rule doing damage while nobody watched (#66), server-only code with an API key shipped to the client twice in a month (#85), "NEVER push to main" forgotten after compaction (#4); limits and tokens spent on rework (#5, #100).
- **Why they don't change:** rules "worked most of the time" (#66); too many mechanisms to learn (A-12); most developers never set up a hook (A-13).

## What everyone already claims

- Works with every agent: Claude Code, Codex, Cursor and more (Context7, rulesync, Ruler, agnix)
- One source of truth, write once (rulesync, Ruler)
- Up to date (Context7 "Up-to-date docs", agentlint "up to date")
- Deterministic, always runs (hooks)

The page can mention these, not lead with them.

## Gaps

| Gap | Evidence | Does the product close it? |
|---|---|---|
| Checks what the agent did, not what the file or docs say | Sync tools, rules linters and docs all improve the text the agent reads, and none checks the result (3 of 4; patterns in `competitors-b.md`); users ask for exactly that: "move every rule that actually matters out of prose" (linter quote 7, #40, #47, #73, #75) | Partly yes: vite-doctor checks the app for framework bugs agents miss, glosslint checks product words through ESLint and Oxlint. Only for those domains. Maxi to confirm |
| The check comes written, you don't write the script | Hooks: you write every script (A-12, A-13); DIY: 18 of 108 built their own; docs tools give no check | Yes for vite-doctor's Nuxt, Vue and Vite rules and glosslint; not for a team's own rules. Maxi to confirm |
| Knowing what each rule, skill, MCP server and doc costs in context | Docs (B-7, #53), sync (every agent gets the same text), DIY rules files that grow (#61, #65); ICP 13 of 108. Thin: 2 competitors plus the ICP | Yes: loadsheet shows what each skill, rules file, MCP server and subagent costs and whether it gets used. Maxi to confirm |
| Breakage you don't control: agent updates, hosted servers, version churn | All 4 (A-7, A-9; B-10 to B-12; rulesync's follow-up issues; agnix rules growing with each release) | No. Our tools track agents and frameworks too. Open gap |
| Help before the agent writes, not only a rejection after | Hooks (#81); docs tools try, but agents skip them (#34, B-4) | Partly: vite-doctor's agent report and readerly's agent output feed the agent what to fix. Needs proof |

## The sentence

> Better than adding another line to CLAUDE.md because the check comes already written, and it fails when the agent gets it wrong.

Chosen by the agent on 2026-12-04: Maxi answered Q-585 "i have no idea tbh..." after saying "up to you" on the list. It merges candidates 1 and 2. The alternative is the one most of the ICP uses (a longer rules file, 31 of 108). The difference is the one only we have: the check is written for you (unlike hooks, which you write) and it checks the result (unlike docs, sync tools and rules linters, which improve the text).

Sameness test: passes all five. (1) Hooks: you write the script; docs: not a check; sync tools and rules linters: check the file, not the agent's work. (2) Provable with vite-doctor's rules and glosslint. (3) Substance: a written check against more prose. (4) Gives up: it covers only what the tools check today, mostly Nuxt, Vue and Vite, and product words. (5) Plain words; the audience says "lint rule", "hook", "check" (#40, #47, #73).

Rejected: "Better than writing your own hooks…" (compares against the smaller group, 18 of 108) and "Better than docs for agents…" (speaks mainly to the Nuxt segment).

Proof needed: one rule taken out of a real CLAUDE.md and caught by vite-doctor or glosslint, with the failing output; vite-doctor's rule list; its 27,757 weekly downloads (`research/data/usage.md`).

The manifesto names no product in headlines or taglines, so later steps use the idea in the copy, not the tool name.

## Sources

- `research/data/competitors-a.md` (hooks, docs made for agents) and `research/data/competitors-b.md` (sync tools, rules linters), each with every link and date read
- `research/data/competitor-reviews.md` (index)
- `research/icp.md`, `research/data/public-quotes.md`, `research/data/public-quotes-2.md`
