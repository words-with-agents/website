# Research findings

**Status:** checked by Maxi (Q-578); widened to 108 quotes on 2026-12-04. Public quotes only; no survey, no analytics, no private conversations yet. The profile built from it is `icp.md`.

## Based on

- `data/public-quotes.md`: 59 verbatim quotes collected 2026-12-04, dated 2025-06 to 2026-12. GitHub issues 20 (anthropics/claude-code, openai/codex, MCP servers, agent config tools), replies to Maxi's X posts 16 (2026-11-07 to 2026-12-02), Hacker News comments 23. Reddit blocked (HTTP 403). The org's own repos have no outside issues yet.
- `data/public-quotes-2.md`: 49 more quotes (#60–108). Reddit 35 through Executor's reddit app (no dates shown), Discord 8 (read only, servers Maxi is in; stopped at a rate limit), X 6. Aimed at objections, the decision moment and non-Nuxt stacks.
- `data/usage.md`: GitHub stars and npm downloads per tool, 2026-12-04.

108 quotes are a hint, not a fact. The X replies all answer one question Maxi asked about Nuxt, so the Nuxt theme is over-represented.

## Numbers

No survey or analytics yet. What exists is reach, not conversion:

| Tool | Stars | npm downloads, last week |
|---|---|---|
| vite-doctor | 37 | 27,757 |
| readerly | 1 | 16,247 (mostly as a dependency of vite-doctor, glosslint and loadsheet) |
| glosslint | 10 | 1,239 |
| loadsheet | 2 | 933 |
| is-mcp-ok | 0 | 775 |
| fleetrc | 2 | 261 |
| skillrc, fleethosts | 0 | not on npm's download API yet |

## Themes

Counts are quotes out of 108; one quote can carry more than one theme.

| Theme | SPICED | Count | Strongest quote |
|---|---|---|---|
| Rules files get ignored, go stale, and the same correction comes back every session | Pain | 31 of 108 | "A rule gets ignored, you add a paragraph, the file grows, other rules get weaker." (#65) |
| Moving the rules that keep breaking into a check that runs (lint, hook, pre-commit, CI) | Decision | 19 of 108 | "A rule in text is a request. A hook is a door" (#68) |
| They built their own fix: a lint rule, a hook, a sync tool, a config linter | Decision | 18 of 108 | "A prose rule costs tokens in every session… A lint rule costs nothing until it's broken" (#47) |
| Agents guess framework APIs from stale memory (Nuxt, Vue, Nuxt UI; one Next.js team) | Pain | 14 of 108 | "Agents write props/slots from stale memory" (#21) |
| Tools, MCP servers, rules and docs fill the context before any work starts | Pain | 13 of 108 | "schemas alone can eat 50k+ tokens before the agent does anything useful" (#52) |
| Objections: docs are enough, a small rules file is enough, hooks get ignored or stall the agent, lint rules are noisy | Objection | 12 of 108 | "make every rule a hard block, and your agents spend the day stuck" (#78) |
| The same setup copied by hand into every agent and machine, and it drifts | Pain | 12 of 108 | "Two weeks later Cursor was still running on old instructions." (#54) |
| A moment that makes it hurt: a rule skipped unwatched, the session ends or compacts, a limit runs out | Critical Event | 9 of 108 | "the misses showed up right when I had stopped watching" (#66) |
| Cost in time, tokens and limits | Impact | 8 of 108 | "it burns the weekly limit on rework" (#5) |
| Failures are silent: no error, the agent reports success | Pain | 7 of 108 | "Some clients dropped that tool for 17 days, with no error" (#88) |
| MCP servers behave differently per client | Pain | 7 of 108 | "It works in MCP Inspector, mcp-remote, Cursor, VSCode. But not Claude" (#90) |
| CLIs and tool output written for people; agents guess from help text | Situation | 5 of 108 | "instead of guessing from human help text" (#93) |
| Skills only get used when the prompt forces them | Pain | 4 of 108 | "Opus barely opened the skills until the prompt said USE ALL THE SKILLS" (#35) |

## Segments we see

Maxi approved these on Q-578. `icp.md` merges them into four:

- **Daily agent users whose rules don't stick** (31 quotes, the largest, primary).
- **Builders who already moved rules into checks** (18 built a fix, 19 moved a rule into a check; overlapping). They agree with the approach and are also the "I'll build it myself" alternative.
- **Nuxt and Vue developers** (14 quotes, skewed by where we looked). vite-doctor's 27.8k weekly downloads.
- **People running several agents, clients and machines, with MCP server maintainers folded in** (drift 12, MCP per client 7, context bloat 13; overlapping). fleetrc, skillrc, fleethosts, is-mcp-ok and loadsheet serve them.

## Surprises and gaps

- **Reach without a home:** vite-doctor has 27.8k npm downloads a week but 37 stars, and the org has no site. Most people who run a tool likely never meet the org. That supports Follow on GitHub as the one action, and putting the org name in each tool's README and CLI output.
- **Many in the audience build their own fix.** Pages that say "we built a tool" compete with "I built one too". The manifesto's stance (move fixes inward, keep adapters thin) is what those builders can't get from their own one-off tool.
- **No words from the org's own users.** The org repos have no outside issues, and none of the 108 quotes names one of our tools. The ICP is about the problem, not about why people chose these tools.
- **The decision moment is the same everywhere:** more words first, then a check for the few rules that keep breaking. Reddit adds the limits of that step: hooks get ignored or edited (#77, #82), hard blocks stall the agent (#78), lint rules for agent code are noisy (#84).
- **Still missing:** dates on Reddit quotes, replies under the large X posts, anyone outside Nuxt who uses vite-doctor, and why anyone picked one of our tools.
