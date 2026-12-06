# Prototype: homepage

Based on: `manifesto-v24.md`, `pages/homepage/brief.md`, `product.md`, `features.md`, `story.md`, `research/icp.md`, `seo-brief.md`, `proof/proof.md`, `competitors.md`, `pages/homepage/openings/story.md`. Missing: customer quotes and testimonials, live domain and manifesto URL, real-project screenshot of an agent-broken rule caught and fixed, measured rules-file line reduction and false-positive rates, and `features.md` descriptions for `fleetrc`, `skillrc`, `is-mcp-ok` and `fleethosts`.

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

> **Visual:** None. The hero is text only; the AGENTS.md file starts beside the Problem section (layout D).

---

## 4. Problem
<!-- Layout: prose -->

**Headline:** "AGENTS.md grows, and the agent still skips it."
**Body:** "Every time an agent misses something, you add another rule or load another skill. Then the session compacts, and you open a diff to find CLAUDE.md ignored again."

**File visual (sample data):**
- **A. Starting 5-line `AGENTS.md`:**
  - Rule 1 (pnpm): "Install packages with pnpm, not npm."
  - Rule 2 (Nuxt fetch): "Call useFetch in Nuxt pages, not $fetch in setup."
  - Rule 3 (bike dock term): "A bike stand is a \"dock\", never a \"rack\" or \"bay\"."
- **B. Rules added by commits:**
  - Week 4 (heading 1): "## Package manager"
  - Week 4 (rule 1): "- Never run npm install. Use pnpm add instead."
  - Week 4 (heading 2): "## After compaction"
  - Week 4 (rule 2): "- Re-read AGENTS.md from the top before editing."
  - Week 9 (heading): "## Skills"
  - Week 9 (rule): "- Load the pnpm skill before touching package.json."
  - Week 9 (IMPORTANT 1): "IMPORTANT: Use pnpm only. NEVER run npm."
  - Week 9 (IMPORTANT 2): "IMPORTANT: NEVER commit package-lock.json."
- **C. Commits (time order):**
  - 9 weeks ago (`a1f3c09`, +5): "Add AGENTS.md"
  - 6 weeks ago (`7c2e81d`, +23): "Forbid npm install in AGENTS.md"
  - 5 weeks ago (`e94b0a2`, +35): "Remind agent to re-read after compaction"
  - 2 weeks ago (`3d6f5b8`, +41): "Require pnpm skill before installs"
  - 4 days ago (`b08c4e7`, +37): "Repeat pnpm rule with IMPORTANT"
  - 2 minutes ago (`f51a9d3`, agent, +4833, mostly `package-lock.json`): "Add date formatting helper"
- **D. Small labels:**
  - Commit list tab: "commits on main"
  - Agent step note: "after compaction"
  - Skipped line tag: "skipped"
  - Tool output badge: "example project"

> **Visual:** One sticky AGENTS.md shared by Problem and Solution (layout D, design/explore/05-solution-d.html)

---

## 5. Solution
<!-- Layout: statement -->

**Headline:** "Move what works toward the center."
**Body:** "Put proven fixes into your project or a shared tool so a diagnostic points to the change and you can delete the rule."

**Tool steps:**

### Step 1 · only-allow
**Label:** "project check"
**Name:** `"preinstall": "npx only-allow pnpm"`
**Body:** "One line in `package.json` stops `npm install` before it writes a lockfile and prints the pnpm command. Delete all 102 lines of pnpm rules."
**Commit:** "Block npm in preinstall, drop pnpm rules"

### Step 2 · vite-doctor
**Label:** "shared tool"
**Name:** `vite-doctor`
**Body:** "Flags `$fetch` in Nuxt setup with no config, points to the line, and prints the `useFetch` fix. You don't need that rule in `AGENTS.md`."
**Commit:** "Add vite-doctor, remove Nuxt fetch rule"

### Step 3 · glosslint
**Label:** "shared tool"
**Name:** `glosslint`
**Body:** "Keep \"dock\" in `.agents/glossary.md` instead of `AGENTS.md`. If \"rack\" shows up in docs, the check fails with the reason and the fix."
**Commit:** "Add glosslint, drop dock wording rule"

> **Visual:** One sticky AGENTS.md shared by Problem and Solution (layout D, design/explore/05-solution-d.html)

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

> **Visual:** None: six rows of text, no picture

---

## 8. Features
<!-- Layout: bento -->
<!-- Grid of eleven equal cards, one per library, a generated cover on top of each card. Eleven cards do not fill a 3-column grid; the design round picks the grid. -->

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

### Drop
**Body:** "Lets your agent publish a plan, page or app over MCP. Comment on the exact spot and it publishes the next version."

> **Visual:** Generated cover: ink page blocks on a layout grid, with one cobalt dot pinning a comment on the exact spot
<!-- Link: https://drop.vitehub.dev · GitHub: https://github.com/vite-hub/drop -->
<!-- Drop is Maxi's project in the vite-hub org, not in words-with-agents -->

---

## 18. Who builds this
<!-- Layout: problem · prose -->

**Headline:** "Built in public on GitHub."
**Person:** Maxi · author of `vite-doctor` and maintainer of Words With Agents
**Body:** "`vite-doctor` shipped in May 2026. In November 2026, I started Words With Agents on GitHub to build the rest in the open from one manifesto. I'd rather not do this alone. If you're hitting the same agent problems I am, open an issue on any repo or send a fix."
**Founder story:** "I got tired of writing the same prompts over and over. Rules in `AGENTS.md` didn't stop agents from making the same mistakes, and the Nuxt skills I wrote and measured across more than 100 runs didn't help either, so I started building tools instead."
<!-- TODO: Maxi's name as he wants it on the page (GitHub shows "Max", @onmax) -->

**Stats strip:**
- {weekly_downloads} · weekly npm downloads <!-- 47,000+ as of 4 Dec 2026; includes CI and dependency installs -->
- {github_stars} · GitHub stars <!-- 52 across the org as of 4 Dec 2026 -->
- {org_libraries} · open-source libraries <!-- 10 in the words-with-agents org as of 4 Dec 2026 -->
<!-- TODO: a real "tokens" number needs a loadsheet run on Maxi's sessions; none exists yet -->

> **Visual:** Maxi's GitHub avatar, linked to https://github.com/onmax
<!-- Photo: Maxi picked his GitHub avatar (Queue Q-633, 5 Dec 2026). File: images/maxi-github-avatar.jpg (460×460, from https://github.com/onmax.png) -->

---

## 15. Final CTA
<!-- Layout: banner -->

**Headline:** "Move the next rule into a tool."
**Subhead:** "We know code, so that's where we're starting. You're welcome to contribute, in software or another field."

**CTA Primary:** `Follow on GitHub` → https://github.com/words-with-agents
**CTA Secondary:** `Read the manifesto` → https://github.com/words-with-agents
<!-- TODO: replace with the manifesto URL once the site domain is chosen -->

> **Visual:** Open-source org repositories and manifesto page on GitHub

---

## 16. Footer

**Body:** "Words With Agents | Read the manifesto | GitHub (https://github.com/words-with-agents) | vite-doctor | glosslint | loadsheet | readerly | fleetrc | skillrc | is-mcp-ok | fleethosts | Open source"
<!-- TODO: add final manifesto URL, site page links and license details once the domain is chosen and glosslint GitHub license metadata is confirmed -->
