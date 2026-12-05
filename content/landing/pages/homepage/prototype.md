# Prototype: homepage

Based on: `manifesto-v24.md`, `pages/homepage/brief.md`, `product.md`, `features.md`, `story.md`, `research/icp.md`, `seo-brief.md`, `proof/proof.md`, `competitors.md`, `pages/homepage/openings/story.md`. Missing: customer quotes and testimonials, live domain and manifesto URL, real-project screenshot of an agent-broken rule caught and fixed, measured rules-file line reduction and false-positive rates, Maxi's two-sentence founder story, and `features.md` descriptions for `fleetrc`, `skillrc`, `is-mcp-ok` and `fleethosts`.

- **Title tag:** CLAUDE.md ignored? Move fixes to tools | Words With Agents
- **Meta description:** CLAUDE.md ignored again? Words With Agents is an open-source GitHub org that moves repeating rules out of AGENTS.md into shared tools and project checks.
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
  - **Round 6 (Maxi: rewrite the ending):**
    1. **Recommended:** "Open-source tools instead of another line in AGENTS.md." (Names what the org builds and replaces the "fewer rules" ending with the exact habit the manifesto pushes against, without repeating the subhead.)
    2. "The rules your coding agent skips belong in tools." (States the org's stance as a direct sentence using the "skips" framing Maxi liked earlier, without narrowing to checks or tying the headline to one filename.)
    3. "Open-source tools that do what agent rules can't." (Keeps the open-source tools opening in a tight, plain line that covers every tool in the org without tying the headline to a single filename.)
  1. **Recommended:** "Open-source tools so your coding agent needs fewer rules." (What we build + the stance; plain enough for a GitHub profile, covers every tool in the org, and states the counter-intuitive idea in nine words without slogan framing.)
  2. "Move what you keep telling your coding agent into tools." (The stance in spoken developer English, starting from the daily habit of repeating the same corrections.)
  3. "Move proven fixes from rules files into shared tools." (Adapted from the manifesto's "Move proven fixes inward", grounded in rules files instead of an abstract direction.)
  4. "Delete the rule once a tool catches the mistake." (Adapted from the manifesto's "Simplify the outer levels"; concrete and sharp, though it leans mostly toward checks.)
  5. "For developers who keep correcting the same agent mistakes." (Who it's for; names the daily reader and pain straight away before introducing the tools.)
  6. "Open-source checks and CLI tools for coding agents." (What we build, in a plain GitHub-org bio style that leaves the stance to the subhead.)
  - **Liked earlier:** "Stop adding rules your coding agent skips. Run a check instead." (Founder's earlier pick; sharp and concrete, though it uses a pitch frame and narrows the org to checks alone.)
- **Subhead options:**
  1. **Recommended:** "Words With Agents is a GitHub org that moves repeating fixes from rules files into shared tools." (One plain sentence naming the org and its core work.)
  2. "We build open-source tools for coding agents. We turn repeating fixes into project checks and shared tools, trim what loads into context, and fix mistakes in public." (Same stance without the phrase "agent experience", if the founder wants to avoid it outside GitHub.)
  3. "Words With Agents is an open-source GitHub organization. We work on the levels around the model so teams can move repeating rules out of prose and into tools." (Names the org and the levels model directly.)
- **Pains → features:**
  - Rules skipped after compaction while framework and word mistakes slip through → `vite-doctor` (level 2 checks for Nuxt, Vue, Nitro and Vite with compact agent output; exits 1 on warnings with `--max-warnings 0`) and `glosslint` (shared product atoms in `.agents/glossary.md` checked through ESLint, Oxlint, x18n and a CLI; exits 1 on findings)
  - Rules files, skills, memory and MCP schemas fill context silently → `loadsheet` (reads local session transcripts to show what each piece costs in context and whether it gets used)
  - CLIs speak to human terminals so agents guess flags and errors → `readerly` (thin output adapters shaping one CLI for a terminal, coding agent, CI, pipe or JSON)
  - Setups drift across agents, machines and MCP clients → repo-level checks outside any single chat, plus `fleetrc`, `skillrc`, `is-mcp-ok` and `fleethosts` on GitHub
- **Stance:**
  - Move proven fixes inward, from heads and rules files into project settings, checks and shared tools (`manifesto-v24.md`)
  - Load less context; measure what rules, skills, memory and attached tools cost (`manifesto-v24.md`)
  - Define atoms with one stable name and keep adapters thin across agents and linters (`manifesto-v24.md`)
  - Simplify the outer levels as inner ones improve, and fix mistakes in public (`manifesto-v24.md`)
  - Everything is open source on GitHub and npm (`product.md`, `proof/proof.md`)
- **Left out:** Trust line (a top bar of npm downloads and star counts reads like a product sales strip, not an open-source idea page); How it works (a three-step onboarding flow sells a single tool; each repo's README covers usage); Promise strip ("no account, no card" lines belong near checkout, not on an open-source org page); Showcase (before/after fixture demos sell tool output; the example screenshots stay inside Features as quiet evidence); Numbers (a five-stat row feels promotional; one plain org total with its caveats inside Who builds this is enough); Comparison (a with/without table frames the org as a vendor competing for buyers rather than an idea); Testimonials (`proof.md` has no customer quotes, user surveys or outside reviews yet; public quotes in `icp.md` are about other tools); Pricing (everything is open source with no paid tiers, so a pricing block adds nothing); FAQ (the manifesto carries the depth and each tool's README covers flags and CI usage, so an objection accordion adds product-page copy without anything essential left to say).
- **Added:** Principles (after Solution), Who builds this (after Features).

---

## 1. Nav

**Body:** "Words With Agents | Principles | Tools | Who we are"

**CTA Primary:** `Follow on GitHub` → https://github.com/words-with-agents

---

## 2. Hero
<!-- Layout: centered -->

**Headline:** "Open-source tools so your coding agent needs fewer rules."
**Subhead:** "Words With Agents is a GitHub org that moves repeating fixes from rules files into shared tools."

**CTA Primary:** `Follow on GitHub` → https://github.com/words-with-agents
**CTA Secondary:** `Read the manifesto` → https://github.com/words-with-agents
<!-- TODO: replace with the manifesto URL once the site domain is chosen -->

> **Visual:** A general TypeScript rule ("Never use any") struck from AGENTS.md, and the ESLint check that replaces it

---

## 4. Problem
<!-- Layout: prose -->

**Headline:** "The rules file grows, and the agent still skips it."
**Body:** "Every time an agent misses something, you add another line to `AGENTS.md` or load another skill. Then the session compacts, and you open a diff to find CLAUDE.md ignored again."

> **Visual:** Growing rules file and a skipped rule in a diff

---

## 5. Solution
<!-- Layout: statement -->

**Headline:** "Move what works toward the center."
**Body:** "Put proven fixes into your project or a shared tool so a diagnostic points to the change and you can delete the rule."

> **Visual:** Proven fix moving inward from rules to shared tool

---

## 17. Principles
<!-- Layout: problem · prose -->

**Headline:** "How we build."
**Body:** "**Move proven fixes inward.** Turn rules that work into project checks or shared tools.

**Load less context.** Measure what your rules and attached tools cost every session.

**Define atoms.** Give each concept one stable name, with no synonyms.

**Keep adapters thin.** Share one core so you can switch agents without rebuilding.

**Simplify the outer levels.** Delete the rule once a check catches the mistake.

**Fix in public.** Publish checks and diagnostics so agents use them today and future models may learn from them."

**CTA Secondary:** `Read the manifesto` → https://github.com/words-with-agents
<!-- TODO: replace with the manifesto URL once the site domain is chosen -->

> **Visual:** Shared atom core connected to agents through thin adapters

---

## 8. Features
<!-- Layout: bento -->
<!-- Grid of ten equal cards, one per library, a generated cover on top of each card. Ten cards leave one alone in a 3-column grid; the design round picks the grid (for example 5 x 2). -->

**Headline:** "What we've built."

### vite-doctor
**Body:** "Finds framework bugs in Nuxt, Vue, Nitro and Vite apps, with a compact agent report."

> **Visual:** Generated cover: stacked ink bars for framework layers, with one cobalt block marking the flagged bug

### glosslint
**Body:** "Checks your product's words against one `.agents/glossary.md` through ESLint, Oxlint, x18n and a CLI."

> **Visual:** Generated cover: uneven ink word bars aligned against one cobalt reference block for the shared glossary

### loadsheet
**Body:** "Reads local session transcripts to show what rules, skills, MCP servers and subagents cost in context."

> **Visual:** Generated cover: proportional ink bars stacked by context weight, with one cobalt block for the largest load
<!-- TODO: run loadsheet on a real session folder (private paths removed) and add a screenshot to proof.md -->

### readerly
**Body:** "Shapes a CLI's output for whoever reads it: a person, coding agent, CI, pipe or JSON."

> **Visual:** Generated cover: one cobalt input block beside varied ink block layouts for human, agent, CI and JSON
<!-- TODO: confirm readerly public status (GitHub is public and npm has 0.1.1 while its README says private) and add a screenshot to proof.md -->

### fleetrc
**Body:** "Keeps the same skills across your agents and machines, synced when a session starts."

> **Visual:** Generated cover: matching ink blocks repeated across a machine grid, led by one cobalt session-start block

### skillrc
**Body:** "Writes agent configs and syncs skills, hooks and MCP servers from git, npm and local folders."

> **Visual:** Generated cover: three ink source blocks feeding one cobalt core above uniform ink config bars

### is-mcp-ok
**Body:** "Checks an MCP server's `tools/list` against what each client does with it."

> **Visual:** Generated cover: one cobalt tool-list bar measured against staggered ink blocks for each MCP client

### fleethosts
**Body:** "Resolves hosts and Tailscale tags, then runs a command on each machine over ssh."

> **Visual:** Generated cover: grouped ink host dots on the grid under one wide cobalt command bar

### whatfrees
**Body:** "Tells your agent what deleting frees on disk, the command to run and whether it's safe."

> **Visual:** Generated cover: packed ink disk blocks beside one cobalt block cleared away into open space

### undroid
**Body:** "Runs Android 16 in your browser."

> **Visual:** Generated cover: ink browser bars above and beside one tall cobalt block for the Android screen
<!-- Link: https://undroid.run -->
<!-- undroid is a friend's project, not an org repo; Maxi confirms with them in person before launch -->

**CTA Primary:** `Follow on GitHub` → https://github.com/words-with-agents

---

## 18. Who builds this
<!-- Layout: problem · prose -->

**Headline:** "Built in public on GitHub."
**Body:** "Words With Agents started on GitHub in November 2026, after `vite-doctor` shipped in May 2026. We build everything in the open from one manifesto, and the core repos carry their own `AGENTS.md` files. As of 4 Dec 2026, our packages had 47,000+ weekly npm downloads, including CI and shared dependencies, and 52 GitHub stars."
<!-- TODO: needs Maxi's two-sentence founder story -->

> **Visual:** Public repositories under Words With Agents on GitHub

---

## 15. Final CTA
<!-- Layout: banner -->

**Headline:** "Follow the work, or bring a fix."
**Subhead:** "We start with code because that is what we know, and we want others to join us."

**CTA Primary:** `Follow on GitHub` → https://github.com/words-with-agents
**CTA Secondary:** `Read the manifesto` → https://github.com/words-with-agents
<!-- TODO: replace with the manifesto URL once the site domain is chosen -->

> **Visual:** Open-source org repositories and manifesto page on GitHub

---

## 16. Footer

**Body:** "Words With Agents | Read the manifesto | GitHub (https://github.com/words-with-agents) | vite-doctor | glosslint | loadsheet | readerly | fleetrc | skillrc | is-mcp-ok | fleethosts | Open source"
<!-- TODO: add final manifesto URL, site page links and license details once the domain is chosen and glosslint GitHub license metadata is confirmed -->
