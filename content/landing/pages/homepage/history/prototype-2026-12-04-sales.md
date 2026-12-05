# Prototype: homepage

Based on: `pages/homepage/brief.md`, `product.md`, `features.md`, `story.md`, `research/icp.md`, `seo-brief.md`, `proof/proof.md`, `competitors.md`, `manifesto-v24.md`, `pages/homepage/openings/story.md`. Missing: customer quotes and testimonials, live domain and manifesto URL, real-project screenshot of an agent-broken rule caught and fixed, measured rules-file line reduction and false-positive rates, Maxi's two-sentence founder story, and `features.md` descriptions for `fleetrc`, `skillrc` and `is-mcp-ok`.

- **Title tag:** CLAUDE.md ignored? Run a check instead | Words With Agents
- **Meta description:** CLAUDE.md ignored mid-task? Words With Agents builds free, open-source checks on GitHub so coding agent rules from AGENTS.md run in your project and CI.
- **URL:** /

## Page strategy

- **For:** developers who work with coding agents every day and keep correcting the same mistakes
- **Want:** to hand work to an agent and trust what comes back without re-reading every line
- **Main action:** follow the organization on GitHub, button "Follow on GitHub" → https://github.com/words-with-agents
- **Visitors know:** problem-aware
- **Primary keyword:** claude.md ignored
- **Lead:** story-led

## Page plan

- **Headline options:**
  1. **Recommended (locked):** "Stop adding rules your coding agent skips. Run a check instead." (From the picked opening; names the exact habit cold social visitors recognise and the concrete alternative in 11 words, without needing the subhead to explain the category.)
  2. "Hand work to your coding agent. Let your project catch the misses." (Result angle: the win of looking away and trusting the diff.)
  3. "A rule in text is a request. Make it a check." (Customer phrase angle, from `icp.md` #68.)
- **Subhead options:**
  1. **Recommended:** "We build open-source tools to improve agent experience. Move proven fixes out of prose, measure what your setup loads into context, and give agents output they can read." (Opens with the org's GitHub tagline and manifesto cadence, pushes fixes explicitly out of prose, and spans checks, context cost and agent-readable output.)
  2. "Words With Agents builds open-source tools for coding agents. Check what the agent wrote, and measure what your setup loads before a task starts." (Names the org, avoids the phrase "agent experience" per `seo-brief.md`, keeps a short two-sentence manifesto rhythm.)
  3. "We build open-source tools for coding agents. Check your code and docs, see which skills and MCP servers get used, and shape CLI output for agents." (Names the concrete surfaces directly without mentioning rules or prose.)
- **Pains → features:**
  - Rules skipped after compaction and wrong code ships green → `vite-doctor` (Nuxt, Vue, Nitro and Vite checks with compact agent report; exits 1 on warnings with `--max-warnings 0`) and `glosslint` (checks product words against `.agents/glossary.md` via ESLint, Oxlint, x18n and CLI; exits 1 on findings)
  - Context fills before work starts while skills sit unused → `loadsheet` (reads session transcripts locally to show what each rules file, skill, MCP server and subagent costs in context and whether it gets used, with or without skills)
  - Setups drift across agents, MCP clients and machines → repo-level checks outside any single chat, plus the org's multi-agent, machine and MCP setup tools (`fleetrc`, `skillrc`, `is-mcp-ok`, `fleethosts`)
  - CLIs talk to people, so agents guess from help text → `readerly` (shapes CLI output for a terminal, coding agent, CI, pipe or JSON) and `vite-doctor` agent format
- **Promises:**
  - Free and open source (`product.md` Offer; `proof.md` Claim 4, found)
  - No account, no card (`product.md` Offer; `proof.md` Claim 4, found)
  - Run from npm in one command (`proof.md` Risk reversal; `features.md`)
  - Follow in one click, undo any time (`product.md` Offer; `brief.md` Offer; `proof.md` Claim 4, found)
- **Left out:** Testimonials (`proof.md` has no customer quotes, user surveys or outside reviews yet; the public quotes in `icp.md` are about other tools and cannot be used as testimonials); Pricing (everything is free and open source with no paid tiers; stated in the Hero, Promise strip and FAQ).
- **Added:** Principles (after Solution), Who builds this (after Numbers).

---

## 1. Nav

**Body:** "Words With Agents | Principles | How it works | Tools | FAQ"

**CTA Primary:** `Follow on GitHub` → https://github.com/words-with-agents

---

## 2. Hero
<!-- Layout: split -->

**Headline:** "Stop adding rules your coding agent skips. Run a check instead."
**Subhead:** "We build open-source tools to improve agent experience. Move proven fixes out of prose, measure what your setup loads into context, and give agents output they can read."
**Checklist:**
- ✓ Catch framework and migration bugs with `vite-doctor`, no config needed
- ✓ Check product words against `.agents/glossary.md` with `glosslint`
- ✓ See what each rules file, skill and MCP server costs in context with `loadsheet`
- ✓ Get the file, line and fix in your terminal, pre-commit hook or CI

**CTA Primary:** `Follow on GitHub` → https://github.com/words-with-agents
**Next to the button:** "Free and open source. One click to follow, undo any time."
**CTA Secondary:** `Read the manifesto` → https://github.com/words-with-agents
<!-- TODO: replace with the manifesto URL once the site domain is chosen -->

> **Visual:** Example project: check flags $fetch with line and fix (file: proof/screenshots/vite-doctor-nuxt0026-failing.png)
<!-- TODO: replace example-project screenshot with a real project where an agent broke a rule from CLAUDE.md and a check caught it -->

---

## 3. Trust line
<!-- Layout: strip -->

**Body:** "47,000+ weekly npm downloads across Words With Agents packages and 52 GitHub stars, read 4 Dec 2026."

---

## 4. Problem
<!-- Layout: cards -->

**Headline:** "The setup around your coding agent fails quietly."
**Subhead:** "CLAUDE.md, AGENTS.md, skills, MCP servers and CLI tools sit around Claude Code, Codex and Cursor. Nothing tells you when a rule is skipped, a skill sits unused, or a machine drifts."

### Rules drop out and wrong code ships green
**Body:** "Everything holds for the first hour. Then compaction hits, and you open a diff to find CLAUDE.md ignored again. The agent puts `$fetch` in a Nuxt or Vue setup block, guesses old props and slots, or writes the wrong product word, then reports success anyway."

> **Visual:** Compaction banner beside raw $fetch and green checkmark

### Context fills up before work starts
**Body:** "Every miss adds another paragraph to AGENTS.md, and MCP tool schemas load on every session whether the task needs them or not. Agents leave skills unopened or skip them silently, and even without skills, stale rules and unused tools burn your weekly limit."

> **Visual:** Context bar full of rules, idle skills and schemas

### Setups drift across agents and machines
**Body:** "You switch from Claude Code to Codex or Cursor when a limit runs out, or open a new machine, and start from zero. You copy rules, skills and MCP configs by hand until one client runs on old instructions or drops a server without an error."

> **Visual:** Two agents and a laptop running different config copies

### CLIs talk to people, so agents guess
**Body:** "Most command-line tools print walls of text and color codes meant for a human terminal. Your agent runs them through bash, guesses flags from `--help` text, and retries blind when an error gives no structured fix."

> **Visual:** Terminal wall of human help text confusing an agent

---

## 5. Solution
<!-- Layout: statement -->

**Headline:** "Put repeating fixes in checks, and measure the rest."
**Subhead:** "A check in your repo costs zero context until something breaks, then prints the line and fix in a format your agent can read."
**Body:** "Words With Agents builds open-source tools for the levels around the model. Checks run in your repo and CI when you look away, local reports show what your rules, skills and MCP servers cost and whether they get used, and the setup lives outside any single chat."

> **Visual:** Terminal check prints line and fix beside context report

---

## 17. Principles
<!-- Layout: problem · prose -->

**Headline:** "Five levels around the model."
**Body:** "Level 1 is the model itself. We can't change training, so we build at levels 2 and 3. Fixes start in your head at level 5 and move into rules, skills or memory at level 4. Once a fix holds up, push it inward to project settings and checks at level 3, or a shared tool any team can install at level 2.

Load less context. Rules, skills and attached tools spend tokens whether a task needs them or not. Measure what loads and drop what sits idle.

Define atoms and keep adapters thin. Give each concept one stable name with clear inputs and outputs, then connect each agent or linter through a thin adapter so you can switch tools without rebuilding your setup.

Simplify the outer levels and fix in public. Every time a check catches a mistake, delete that paragraph from your rules file. Publishing those checks and diagnostics helps agents fix today's diffs and gives future models examples to learn from."

**CTA Secondary:** `Read the manifesto` → https://github.com/words-with-agents
<!-- TODO: replace with the manifesto URL once the site domain is chosen -->

> **Visual:** Five nested boxes from your head down to the model

---

## 6. How it works
<!-- Layout: cards -->

**Headline:** "How a check runs in your repo."

### Run one command on your project
**Body:** "Run `pnpm dlx vite-doctor .` with no config on a Vite or Nuxt app, or point `glosslint` at one `.agents/glossary.md` file for product terms."

> **Visual:** Single npm command running a check on a repo

### Let the agent read the output
**Body:** "Pass the output straight back to your agent. When an agent runs `vite-doctor`, it detects the runtime and prints compact JSON with verify and rerun commands so the agent can fix the diff itself."

> **Visual:** Structured diagnostic pointing to file, line and fix

### Fail the build where nobody can skip it
**Body:** "Put the command in pre-commit or CI. `glosslint` exits 1 on findings by default. For `vite-doctor`, pass `--max-warnings 0` so a warning exits 1 instead of 0."

> **Visual:** Failing CI step blocking a PR with a fix line

---

## 7. Promise strip
<!-- Layout: strip -->

### Free and open source
### No account, no card
### Run from npm in one command
### Follow in one click, undo any time

> **Visual:** Four short promises laid out in one horizontal row

---

## 8. Features
<!-- Layout: rows -->

**Headline:** "What ships today."

### Framework and migration bugs before review
**Body:** "Run Vite Doctor via `pnpm dlx vite-doctor .` on Nuxt, Vue, Nitro or Vite apps to catch migration issues and mistakes like raw `$fetch` in setup."

> **Visual:** Example project: check flags $fetch in setup (file: proof/screenshots/vite-doctor-nuxt0026-failing.png)

### Product words checked against one glossary
**Body:** "Keep your terms in `.agents/glossary.md` and check them with `glosslint` through ESLint, Oxlint, x18n or its CLI. Banned words print the reason and replacement."

> **Visual:** Example project: wrong product term flagged with replacement (file: proof/screenshots/glosslint-avoid-finding.png)

### What your rules, skills and tools cost in context
**Body:** "Run `loadsheet` on local session transcripts to see what each rules file, skill, MCP server and subagent costs in context and whether it gets used, with or without skills."

> **Visual:** Local report of context cost per rule and skill
<!-- TODO: run loadsheet on a real session folder (private paths removed) and add a screenshot to proof.md -->

### CLI output that agents can parse
**Body:** "If you build CLIs, `readerly` shapes one command's output for a terminal, a coding agent, CI logs, a pipe or JSON, so agents read structured diagnostics instead of human help text."

> **Visual:** One CLI output shaped for human, CI and agent
<!-- TODO: confirm readerly public status (GitHub is public and npm has 0.1.1 while its README says private) and add a screenshot to proof.md -->

### Tools for multi-agent, machine and MCP setups
**Body:** "Switching agents, machines or MCP clients shouldn't lose your setup. We also publish `fleetrc`, `skillrc`, `is-mcp-ok` and `fleethosts` on GitHub."

> **Visual:** Public setup repositories under Words With Agents on GitHub
<!-- TODO: add one-line descriptions and screenshots for fleetrc, skillrc and is-mcp-ok to features.md and proof.md -->

**CTA Primary:** `Follow on GitHub` → https://github.com/words-with-agents

---

## 9. Showcase
<!-- Layout: before-after -->

**Headline:** "Two rules, before and after."
**Subhead:** "Real CLI runs on our own example projects, not customer repos."

### Example project: SSR data-fetching rule in a page
**Body:** "Before: a line in `CLAUDE.md` asking for `useFetch` or `useAsyncData` instead of raw `$fetch` at the top of `<script setup>`. After: `vite-doctor . --format text` flags `NUXT0026` at `app/pages/index.vue:2:21`, prints the fix, `await useFetch(...)` or `await useAsyncData(...)`, and links to the diagnostic doc. Pass `--max-warnings 0` to exit 1, or `--format agent` for one JSON line with verify and rerun commands. Once fixed, it exits 0 with 0 warnings."

> **Visual:** Example project: NUXT0026 finding with file, line and fix (file: proof/screenshots/vite-doctor-nuxt0026-failing.png)
<!-- TODO: replace with a real-project run where an agent broke a rule from Maxi's CLAUDE.md and vite-doctor caught it -->

### Example project: product terminology rule in docs
**Body:** "Before: a note in `AGENTS.md` saying to write 'dock' instead of 'rack' or 'bay' for a powered bike stand. After: `glosslint check docs` flags `GLOSSLINT_AVOID` on 'rack' at `docs/riding.md:3:56`, explains 'Racks are unpowered', suggests the fixed sentence, defines 'dock', and exits 1."

> **Visual:** Example project: GLOSSLINT_AVOID finding with replacement line (file: proof/screenshots/glosslint-avoid-finding.png)

---

## 10. Numbers
<!-- Layout: stat-row -->

**Headline:** "Across the org on npm and GitHub, read 4 Dec 2026."
**Subhead:** "npm counts CI runs, mirrors and shared dependency installs, so downloads overlap and aren't unique users. The weekly total includes `readerly` at 16,000+, mostly as a dependency, plus `is-mcp-ok` at 700+ and `fleetrc` at 200+. Every package except `vite-doctor` is only weeks old."

### 47,000+
**Body:** "Weekly npm downloads across all org packages."

### 52
**Body:** "GitHub stars across all org repos."

### 27,000+
**Body:** "Weekly `vite-doctor` downloads, published May 2026."

### 1,200+
**Body:** "Weekly `glosslint` downloads."

### 900+
**Body:** "Weekly `loadsheet` downloads."

---

## 18. Who builds this
<!-- Layout: problem · prose -->

**Headline:** "Built in public on GitHub."
**Body:** "We started Words With Agents in November 2026 at https://github.com/words-with-agents. `vite-doctor` first shipped on npm in May 2026; `glosslint`, `loadsheet`, `readerly`, `fleetrc`, `is-mcp-ok`, `skillrc` and `fleethosts` went live in November and December 2026.

The core repos carry their own `AGENTS.md` files for agents working on the code, and all of it follows one public manifesto: 'A team and its agents share a world only when they share words.'"
<!-- TODO: needs Maxi's two-sentence founder story -->

> **Visual:** Public repositories under Words With Agents on GitHub

---

## 11. Comparison
<!-- Layout: table -->

**Headline:** "What teams try before checks."

**Row:** A longer rules file
**With Words With Agents:** Zero context cost until a rule breaks, then the exact line and fix.
**Without:** Loads every session, weakens older rules, and the agent still skips lines after compaction.

**Row:** Hooks you write yourself
**With Words With Agents:** Pre-written npm checks with structured fix output, ready for hooks or CI.
**Without:** Shell scripts you maintain yourself, matchers that break across updates, and edit hooks agents dodge via the shell.

**Row:** Docs for agents
**With Words With Agents:** Inspects the code and docs after writing, for framework bugs and product terms.
**Without:** Cuts API guessing upfront, but spends tokens and never stops a bad diff.

**Row:** Sync tools
**With Words With Agents:** One check in your repo and CI, shared by any agent without copying files.
**Without:** Copies prose across config files and can overwrite hand edits. Every rule stays optional.

---

## 14. FAQ
<!-- Layout: accordion -->

**Headline:** "Questions before you add another tool."

### Which rules file should I keep?
Keep `CLAUDE.md`, `AGENTS.md`, or whichever file your agents read, for goals, tone and decisions code can't express. Move only the rules that keep breaking into checks.

### Is a short, 30-line rules file enough?
No. Agents still skip short files mid-task or after compaction. Keep yours small to save context, and back repeating rules with checks.

### What if I don't use skills, or my context window fills up fast?
`loadsheet` works with or without skills. It reads local session transcripts to show what each rules file, skill, MCP server and subagent costs in context and whether the agent ever touches it, so you decide what to drop. It is still early and only reports on local transcripts.

### Do docs files and docs MCP servers fix framework mistakes?
Partly. `llms.txt` and docs MCP servers, including Nuxt's free ones, cut API guessing upfront. Agents still drop raw `$fetch` into setup or skip helpers anyway, which `vite-doctor` catches after the edit.

### My hook was ignored. Can an agent skip a check?
An agent can dodge a local edit hook by editing files through shell commands. Put the check in CI so it sits outside the agent's reach.

### Won't hard blocks leave my agent stuck, or add lint noise?
Run new checks as warnings first and gate CI only on rules you trust. `vite-doctor` exits 0 on warnings by default and exits 1 only with `--max-warnings 0`. `glosslint` exits 1 on banned terms and prints the replacement so the agent fixes the line instead of stalling. We haven't measured false-positive rates across real repos yet.

### I already have git hooks, or write my own scripts. Why add this?
Keep them. These tools run inside your existing pre-commit hooks and CI. Write your own script for repo-specific rules; use ours for maintained framework checks and glossary linting across ESLint, Oxlint and x18n.

### Does this work across coding agents, and survive compaction?
Yes. Checks run in your terminal, hooks and CI, outside any chat window, so compaction and switching between Claude Code, Codex and Cursor don't affect them. Pre-written checks cover Nuxt, Vue, Nitro, Vite and product words today, and `loadsheet` reads local transcripts across agents. Other stacks still need your own checks.

### Is it free, and do I need an account?
Yes. Everything is free and open source on GitHub and npm, with no account and no card.

---

## 15. Final CTA
<!-- Layout: banner -->

**Headline:** "Work you can leave running."
**Subhead:** "Follow Words With Agents on GitHub for new tools, checks and manifesto updates, or run `pnpm dlx vite-doctor .` on a repo."

**CTA Primary:** `Follow on GitHub` → https://github.com/words-with-agents
**Next to the button:** "Free, open source, unfollow any time."
**CTA Secondary:** `Read the manifesto` → https://github.com/words-with-agents
<!-- TODO: replace with the manifesto URL once the site domain is chosen -->

> **Visual:** Clean check run passing with zero warnings after fix

---

## 16. Footer

**Body:** "Words With Agents | Read the manifesto | GitHub (https://github.com/words-with-agents) | vite-doctor | glosslint | loadsheet | readerly | fleetrc | skillrc | is-mcp-ok | fleethosts | Open source"
<!-- TODO: add final manifesto URL, site page links and license details once the domain is chosen and glosslint GitHub license metadata is confirmed -->
