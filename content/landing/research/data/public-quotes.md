# Public quotes: developers describing the problems Words With Agents tools address

Collected 2026-12-04, read only. 59 verbatim quotes, no names or handles. Quotes are trimmed with "…" only at the edges or between sentences; no word was changed (markdown line breaks collapsed to spaces; a leading `@` mention of the org's founder was dropped from X replies). Dates are the post date shown by the source (GitHub: the date the issue was opened).

## Sources searched, counts, blocks

| Source | What I ran | Quotes used |
|---|---|---|
| GitHub issues (`gh api`, search API) | org repos `words-with-agents/*` (issues list), then broad searches: CLAUDE.md ignored, agent keeps making the same mistake / AGENTS.md, MCP tools context bloat, sync skills across agents and machines, MCP schema rejected per client, Nuxt/Vue agent mistakes, CLI output for agents | 20 |
| X, through Executor SuperX (replies to the org founder's posts; live reads of his timeline) | replies to the post asking where agents struggle writing Nuxt, to the Nuxt skills evals thread, to the readerly post | 16 |
| Hacker News (Algolia comments API) | about 30 queries on the same themes | 23 |
| Reddit | r/ClaudeAI, r/cursor, r/ClaudeCode search.json | 0 |

**Blocked:** Reddit returned HTTP 403 on `www.reddit.com/r/<sub>/search.json` (tested ClaudeAI, cursor, ClaudeCode; the others were not tried after the first three failed). No browser used, as instructed.

**Empty or thin:** the org's own repos (`vite-doctor`, `glosslint`, `loadsheet`, `readerly`, `is-mcp-ok`, `fleetrc`, `skillrc`) have only pull requests from the maintainers, no outside issues or discussions yet. `nuxt/vite-doctor` does not exist on GitHub (404). The X search tools I found (`triage_posts`, `search_leads`) spend credits, so I did not use them; X quotes come only from replies to the founder's posts, so they skew to Nuxt people. Two X post reads hit a rate limit. HN search is fuzzy and returned nothing for long queries about Nuxt/Vue and agent-readable CLI output: the "CLI output for agents vs people" and "MCP differs per client" themes are the thinnest.

Role labels say what the person was doing, not who they are. Some HN and GitHub authors are also selling a tool in the same comment; where that is the case the role says so.

---

## 1. GitHub issues

### Agents ignore CLAUDE.md / AGENTS.md, repeat mistakes

1. "Claude Code acts as if CLAUDE.md files don't exist or are optional suggestions"
   Claude Code user, GitHub issue on anthropics/claude-code, 2025-06-24 — https://github.com/anthropics/claude-code/issues/2544

2. "Currently none - manually reminding Claude Code of rules in each session, but even then compliance is inconsistent."
   Claude Code user (answering "Workaround"), GitHub issue on anthropics/claude-code, 2025-06-24 — https://github.com/anthropics/claude-code/issues/2544

3. "Claude performs the Read tool call on CLAUDE.md, shows it in the tool output, but then violates the instructions in the very next turn."
   Developer using Claude Code 8+ hours a day, GitHub issue on anthropics/claude-code, 2026-02-25 — https://github.com/anthropics/claude-code/issues/28469

4. "After context compaction triggers, Claude loses critical information from CLAUDE.md and MEMORY.md files. Rules like "NEVER push to main branch" (production ERP) or "NEVER overwrite production config" get forgotten."
   Developer using Claude Code 8+ hours a day, GitHub issue on anthropics/claude-code, 2026-02-25 — https://github.com/anthropics/claude-code/issues/28469

5. "it ignores the instructions, rules and skills it has loaded; … it repeats mistakes that are documented in its own loaded rules; it burns the weekly limit on rework."
   Heavy daily Claude Code user, GitHub issue on anthropics/claude-code, 2026-10-27 — https://github.com/anthropics/claude-code/issues/105477

6. "Users shouldn't have to stack a CLAUDE.md rule + memory entries + enforcement hooks just to get clean code, and that still working partially."
   Claude Code user, GitHub issue on anthropics/claude-code, 2026-06-07 — https://github.com/anthropics/claude-code/issues/65961

7. "Agent-written changes keep shipping with the same class of fundamental mistakes. The tests pass because each test checks one piece in isolation."
   Maintainer of an agent-heavy project, GitHub issue on openclaw/openclaw, 2026-10-10 — https://github.com/openclaw/openclaw/issues/168070

8. "Adding PostHog looks like a five-line job, but most of the ways it goes wrong raise no error, so a generic agent ships broken analytics and reports success."
   Maintainer of a tool that guides agents through an SDK setup, GitHub issue on PostHog/wizard, 2026-10-12 — https://github.com/PostHog/wizard/issues/1439

### Rules, skills, MCP tools bloat context

9. "Ruflo ships **106 agent definition files** (1.19MB / ~300K tokens) in `.claude/agents/`. The majority of these agents reference MCP servers that don't exist in a standard installation, making them dead weight that inflates every conversation's context window."
   Claude Code user, GitHub issue on ruvnet/ruflo, 2026-04-02 — https://github.com/ruvnet/ruflo/issues/1504

10. "The MCP tool list is 574,966 bytes for 246 tools (about 144,000 tokens; 305,002 bytes without output schemas). A client that loads every tool pays that in context on each session."
    MCP server maintainer, GitHub issue on colliedesk/colliedesk, 2026-11-11 — https://github.com/colliedesk/colliedesk/issues/535

11. "Context window bloat — every exposed tool consumes tokens, leaving less room for actual conversation and reasoning"
    MCP server developer, GitHub issue on srbhptl39/MCP-SuperAssistant, 2026-02-26 — https://github.com/srbhptl39/MCP-SuperAssistant/issues/182

12. "Model confusion — smaller/faster models perform worse when given too many tools to reason about"
    MCP server developer, GitHub issue on srbhptl39/MCP-SuperAssistant, 2026-02-26 — https://github.com/srbhptl39/MCP-SuperAssistant/issues/182

13. "The model gets confused or makes poor tool choices when presented with too many options"
    Developer building agent apps, GitHub issue on vercel/ai, 2026-01-21 — https://github.com/vercel/ai/issues/11920

### Same setup on every agent and machine

14. "People who use coding agents seriously run several harnesses (Claude Code, Codex, OpenCode, Cursor) on several machines, and the same instructions, skills and MCP servers end up copied into each one by hand. They drift. The maintainer's own setup shows it today: `~/.codex/AGENTS.md` holds an older copy of `hosts/windy.md`…"
    Maintainer of an OpenCode config tool, GitHub issue on nandorocker/ocp, 2026-11-19 — https://github.com/nandorocker/ocp/issues/19

15. "every new SSH devbox, WSL distro, or fresh container starts "amnesiac" — missing the user's personal agent instructions, persistent memories, skills, slash commands, subagents, MCP servers, and plugins … Users currently have to manually `scp`/`rsync` dot-directories (`~/.copilot`, `~/.claude`, `~/.agents`, `.github/skills`, etc.)"
    Developer of an agent IDE, GitHub issue on l0ng-ai/openidea, 2026-11-28 — https://github.com/l0ng-ai/openidea/issues/6657

16. "I use Codex across multiple Macs and want a safe native way to keep baseline configuration consistent."
    Codex user, GitHub issue on openai/codex, 2026-06-05 — https://github.com/openai/codex/issues/26691

17. "Users with multiple machines (e.g., Linux desktop + MacBook) must manually maintain separate configurations."
    Claude Code user, GitHub issue on anthropics/claude-code, 2026-02-03 — https://github.com/anthropics/claude-code/issues/22648

18. "Skills are currently maintained by hand in four disconnected places — `~/.claude/skills` (13 skills), `~/.hermes/skills` (98 curator-managed), an empty `~/.codex/skills`, and OpenCode"
    Developer running several agents, GitHub issue on djbclark/site-djbclark, 2026-08-06 — https://github.com/djbclark/site-djbclark/issues/99

### MCP servers behave differently per client

19. "Without hints the spec defaults `destructiveHint` to true, so clients ask for confirmation even before `list_calendars`, and directories can't show which tools only read."
    MCP server maintainer, GitHub issue on langmail/caldav-mcp, 2026-12-04 — https://github.com/langmail/caldav-mcp/issues/253

20. "MCP SDK clients check `structuredContent` against the `outputSchema` they cached from `tools/list`. So when we add an output field, a client still holding the older schema rejects every response from that tool, including writes that succeeded on the server"
    MCP server maintainer, GitHub issue on getsentry/toolkit, 2026-11-16 — https://github.com/getsentry/toolkit/issues/2293

---

## 2. X (replies to the org founder's posts)

Context: on 2026-11-07 he asked "where do agents struggle for you?" writing Nuxt code; the replies below answer that. Post: https://x.com/i/status/2119005553775030726. Links go to each reply. Roles are inferred from the reply text only.

### Agents guess Nuxt, Vue and Nuxt UI APIs wrong

21. "Nuxt UI, by far. Agents write props/slots from stale memory — content in the default slot instead of #body, stray children next to named slots (whole group silently doesn't render), widths via class instead of :ui. We now force a Nuxt UI MCP lookup before any component code.(1/5)"
    Nuxt dev, X reply, 2026-11-07 — https://x.com/i/status/2119014163049861277

22. "hydration mismatches are a big one, agents happily touch window during setup and never notice it only breaks on ssr"
    Nuxt dev, X reply, 2026-11-07 — https://x.com/i/status/2119034323361747427

23. "Biggest miss I see: agents treat the file tree as the app. File routes, auto-imports, and extends layers only exist after Nuxt resolves them."
    Nuxt dev who built an MCP server for this, X reply, 2026-11-10 — https://x.com/i/status/2120126515367362804

24. "the ancestral urgency to import things that are autoimported, and the visceral urge to create composables for even the tiniest interaction (also hard to keep them up to date about i18n changes & features)"
    Nuxt dev, X reply, 2026-11-07 — https://x.com/i/status/2119083230766719436

25. "They keep on using ref instead of usestate"
    Nuxt dev, X reply, 2026-11-07 — https://x.com/i/status/2119116036058325492

26. "Uses computed for things that never need to recompute. Builds functionality from scratch that is available in Nuxt, Nitro, H3, VueUse."
    Nuxt dev, X reply, 2026-11-08 — https://x.com/i/status/2119334637205856592

27. "For Nuxt UI I have to explain again global vs local override and the diff between component class names in app.config.ts vs variable override in main.css. For instance some rounded-* value change that creates inconsistencies between a button and a dropdown."
    Nuxt UI user, X reply, 2026-11-07 — https://x.com/i/status/2119036811137699899

28. "Agents most often miss that top-level $fetch in <script setup> runs on both server and client, causing duplicate requests and hydration mismatches. The h3 utils gap comes up nearly as often."
    Nuxt dev, X reply, 2026-11-07 — https://x.com/i/status/2119038152186982448

29. "For me it's data fetching — agents mix up useFetch and $fetch every time. Deployment is second."
    Nuxt dev, X reply, 2026-11-07 — https://x.com/i/status/2119082271429050730

30. "From my experience ai still not discover auto imports in server ,utils rest is okay so far"
    Nuxt dev, X reply, 2026-11-07 — https://x.com/i/status/2119049124775329959

31. "Tend to use relative paths instead of path helpers to import utils and so on."
    Nuxt dev, X reply, 2026-11-07 — https://x.com/i/status/2119036199574577369

### What people tried (docs, llms.txt, MCP, skills)

32. "I had some issues, but after adding nuxt and nuxt ui llms.txt and mcp tools, agents do much better."
    Nuxt dev, X reply, 2026-11-07 — https://x.com/i/status/2119065371173122368

33. "Data Fetching. But once we provide link to the docs, the agent does not make mistakes on data fetching."
    Nuxt dev, X reply, 2026-11-07 — https://x.com/i/status/2119090389353423243

34. "This comes as a surprise to me. I find that models still tend to omit the usages of Nuxt, Nitro and H3 specific helpers if not prompted. They also still tend to write custom event busses and even add event listeners to window, which means they also break SSR some of the time."
    Nuxt dev, X reply to a post about skill evals, 2026-11-26 — https://x.com/i/status/2126002377396306223

35. "Detail worth underlining from the timeline: Opus barely opened the skills until the prompt said USE ALL THE SKILLS. So the $10 → $18 is the price of forced reading. Left alone, it mostly ignored them, which is kind of its own answer."
    Developer reading skill-eval results, X reply, 2026-11-27 — https://x.com/i/status/2126235632997478663

### CLI output for agents

36. "nice, i've vibed a few small clis myself (firmenbuch registry, screenshots) and never thought about the agent as a second user."
    CLI author, X reply to the readerly announcement, 2026-12-02 — https://x.com/i/status/2128138658897121358

---

## 3. Hacker News comments

Links: `https://news.ycombinator.com/item?id=<id>`.

### Agents ignore CLAUDE.md / AGENTS.md; correcting every session

37. "I have a helper script documented in CLAUDE.md that lets Claude or me get specific build/log outputs with a few one liner commands yet Claude can't be bothered to remember running them half the time."
    HN commenter, 2025-11-25 — https://news.ycombinator.com/item?id=46050854

38. "I have quite explicit and strong instructions (e.g. don't write massive comments, use existing functionality, etc.) in CLAUDE.md files which seem to get bypassed surprisingly quickly when doing real tasks. Yet if I tell it these things in a prompt during the task, it performs way better."
    HN commenter, 2026-07-29 — https://news.ycombinator.com/item?id=49097308

39. "Unrelated, but I frequently tell Claude to use the Edit tool instead of bash/python scripts because it regularly times out for 2 minutes because of a mangled heredoc, extra character (-, \, ...) that causes the script to hang. This instruction is in my toplevel CLAUDE.md but is somehow generally ignored."
    HN commenter, 2026-11-08 — https://news.ycombinator.com/item?id=50411225

40. "IME CLAUDE.md rarely gets fully honored. I've left HN comments before about how I had to convert some CLAUDE.md instructions to pre-commit deterministic checks due to how often they were ignored. My guesstimate is that it is about 70 % reliable."
    HN commenter, 2026-02-25 — https://news.ycombinator.com/item?id=47151804

41. "all of these pointers are in the CLAUDE.md file, so it just ignored instructions because it thought it was smarter than the world and didn't need them."
    HN commenter, 2026-11-09 — https://news.ycombinator.com/item?id=50433375

42. "For me, Claude Code completely ignores the instruction to read and follow AGENTS.md, and I have to remind it every time."
    HN commenter, 2025-07-03 — https://news.ycombinator.com/item?id=44452037

43. "I've noticed Opus 5 repeatedly ignored my Claude.md in several ways. Particularly when it comes to verbosity of comments in code."
    HN commenter, 2026-08-11 — https://news.ycombinator.com/item?id=49260344

44. "Anthropic models ignore the shared system prompt to use the Paseo tools for sub-agents and prefer to use its own native sub-agents. It ignores the skills mentioned in the system prompt, but will use them if I explicitly tell it to in a user prompt…"
    HN commenter running an agent orchestrator, 2026-10-31 — https://news.ycombinator.com/item?id=50312092

45. "I kept losing the same hour to Claude Code. It would finally work out why a test was flaky or how our staging database wanted to be connected to, and then the session ended. Next week, different file, same problem, and it started from zero. CLAUDE.md never had the fix in it, and I did not want CLAUDE.md to grow every time something broke."
    Claude Code user who then built a tool (Show HN-style comment), 2026-11-09 — https://news.ycombinator.com/item?id=50429921

46. "they'd make a mistake, I'd correct them, and later they'd make the exact same mistake again. The instruction files (CLAUDE.md, AGENTS.md) are supposed to solve this, but maintaining them manually is tedious and I'd always forget to update them."
    Developer who then built a tool, HN comment, 2026-02-17 — https://news.ycombinator.com/item?id=47051518

47. "I built this after watching our CLAUDE.md grow with lines like "always inject a Clock" or "log messages are lowercase", each added after an agent got something wrong, and agents still getting them wrong. A prose rule costs tokens in every session, whether the task needs it or not, and the agent can still skip it. A lint rule costs nothing until it's broken, and then it says exactly what's wrong."
    Developer who then built a tool, HN comment, 2026-11-05 — https://news.ycombinator.com/item?id=50378684

48. "The first way we did this was with cursor hooks that ran checks after each turn completed so that it wasn't up to the agent whether to do the check or not."
    Developer on a team using Cursor, HN commenter, 2026-11-19 — https://news.ycombinator.com/item?id=50566858

49. "Steering/corrective instructions are now supposed to go into memories - which are non-portable? How do we manage these documents for team members without everyone repeating themselves?"
    HN commenter, 2026-07-28 — https://news.ycombinator.com/item?id=49091272

### Context bloat from MCP servers and docs

50. "My main issue with MCP servers has been context bloat. Skills have progressive disclosure, and allow me to turn off auto invocation with something like this in the SKILL.md file: disable-model-invocation: true Most MCP servers still bloat up my context even when I am not using them at all. Why can't they be configured to allow me to keep them out unless I really need to use them?"
    HN commenter, 2026-08-05 — https://news.ycombinator.com/item?id=49179362

51. "mcp servers tend to inject too many tokens into the context, that might not be relevant for the task at hand."
    HN commenter, 2026-05-15 — https://news.ycombinator.com/item?id=48145993

52. "data vendors pack dozens of tools into a single MCP server, schemas alone can eat 50k+ tokens before the agent does anything useful."
    Developer of an agent product, HN comment, 2026-04-14 — https://news.ycombinator.com/item?id=47767067

53. "llms-full.txt is generally not useful to me, because they are generally too big and consume too many tokens. For example, Next.js has an llms-full.txt[0] which is, IIRC, around 800K tokens."
    HN commenter using a copy-paste workflow, 2025-07-31 — https://news.ycombinator.com/item?id=44750996

### Same setup on every agent and machine

54. "I kept maintaining the same rules in three different files. CLAUDE.md, .cursor/rules/main.mdc, .github/copilot-instructions.md. Every time I updated one I forgot the others. Two weeks later Cursor was still running on old instructions."
    Developer who then built a tool, HN comment, 2026-03-15 — https://news.ycombinator.com/item?id=47389968

55. "I was mass copy-pasting skills between Claude Code, Cursor, and Codex. Every agent has its own skills directory, its own format, and no way to sync them."
    Developer who then built a tool, HN comment, 2026-01-29 — https://news.ycombinator.com/item?id=46812424

56. "I often switch between ClaudeCode for heavy coding, hit the 5hr limit, switch to Codex to finish it up."
    HN commenter using several harnesses, 2026-10-01 — https://news.ycombinator.com/item?id=49926106

### Silent config failures, agents guessing

57. "I had a Claude Code skill named `Review-Code`. It never auto-triggered. No error message. I spent 20 minutes debugging prompt engineering before realizing the Agent Skills spec requires kebab-case names (`review-code`). The spec is clear about this, but Claude Code doesn't validate it - it just silently ignores the skill."
    Developer who then built a config linter, HN comment, 2026-02-12 — https://news.ycombinator.com/item?id=46983893

58. "Spending hours explaining my codebase structure to Claude/Cursor every time I started a new feature."
    Developer of a starter template, HN comment, 2026-03-26 — https://news.ycombinator.com/item?id=47531794

59. "AI coding assistants (Claude, Cursor, Copilot) don't understand existing UI projects. They generate components with wrong styling, miss existing reusable components, and break naming conventions."
    Developer who then built a tool, HN comment, 2026-02-25 — https://news.ycombinator.com/item?id=47156533
