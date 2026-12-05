# Competitors B: rules sync tools (C) and linters for rules files (D)

Read 2026-12-04, read only. No contact, no sign-up, no votes. Existing quotes are cited by number (#1-#59 in `public-quotes.md`, #60-#108 in `public-quotes-2.md`) and not repeated. New quotes are verbatim (line breaks collapsed to spaces, edges trimmed with "…"), attributed by role, with link and date. Reddit gave no post dates through the tool, so those say "date not shown". The post URL is the link.

Role labels say what the person did in the thread. Where the person also sells a rival tool, the label says so.

---

# C. Rules sync tools: rulesync and Ruler

## Based on

| Source | What I read | Count |
|---|---|---|
| rulesync site `rulesync.dyoshikawa.com` (home) and GitHub README | headline, feature list, supported-tool table, install | 2 pages |
| Ruler README (GitHub raw; Ruler has no separate site) | headline, "Why Ruler?", features, agent table | 1 page |
| GitHub API: repo stats, issues sorted by comments, issues from outside users | rulesync 33 open issues; Ruler 23 open | about 40 issues read |
| GitHub issue search for other repos that mention either tool | read 7 | 7 issues |
| Hacker News (Algolia) | one thread where Ruler's own maintainer answers (LNAI Show HN, 2026-02-03) and 3 other comments naming Ruler | 9 comments used |
| Reddit through the Executor `reddit` app | sync threads in r/codex, r/ClaudeCode, r/cursor, r/ClaudeAI, r/AI_Agents | 6 threads read |

**Blocks:** none. The Reddit app worked. Search for "rulesync" on Reddit returns unrelated posts, and no comment in the sync threads I read names rulesync or Ruler (see Patterns). The rulesync site is a VitePress page; I read its homepage text only, not the docs pages. No G2, Capterra or Product Hunt pages exist for either tool.

**New quotes: 23 on the tools themselves** (rulesync 6, Ruler 13, tools of the same kind 4), plus 5 adjacent quotes about DIY symlinks. That is under 10 for rulesync: its public issue tracker is mostly the maintainer's own "Follow up X upstream updates" issues, not user feedback.

## Stats (read 2026-12-04)

| | rulesync | Ruler |
|---|---|---|
| GitHub | `dyoshikawa/rulesync`, 1,685 stars, 33 open issues, created 2025-06-18, last push 2026-12-04 | `intellectronica/ruler`, 3,008 stars, 23 open issues, created 2025-05-20, last push 2026-11-22 |
| npm | `rulesync`: 428,569 last week; 1,748,390 last 30 days | `@intellectronica/ruler`: 197,292 last week; 639,500 last 30 days |
| License | MIT | MIT |
| Status | npm version 43.x in issues (frequent releases) | README says "Beta Research Preview" |

Ruler has more stars (3,008 vs 1,685) but rulesync has about 2x the weekly downloads. npm counts include CI installs and bots, so read downloads as a ceiling on real users.

## Promise

**rulesync** (https://rulesync.dyoshikawa.com/, read 2026-12-04)
- Headline: "Rulesync"
- Subheadline: "Unified AI Rules Management"; tagline: "Generate configuration files for various AI development tools from unified AI rule files."
- Four feature lines: "Single Source of Truth: Author rules once, generate everywhere. Stop duplicating instructions across multiple AI assistants." / "Tool Freedom Without Friction: Let developers pick the assistant that fits their flow without rewriting team standards." / "Clean, Auditable Outputs: Plain configuration files you can commit, review, and ship. Your generated files keep working even without Rulesync." / "Fast Onboarding & Consistency: New team members get the same conventions, context, and guardrails immediately."
- GitHub README opening: "A Node.js CLI tool that automatically generates configuration files for various AI development tools from unified AI rule files."
- Type: category plus outcome ("unified rules management", "author once"). Speaks to a team lead or a developer who uses several assistants. Expects knowledge of what `.cursorrules`, `CLAUDE.md`, MCP, skills and subagents are; the README table has 83 rows of tool and feature support, so it is for people who already compare tools.

**Ruler** (https://github.com/intellectronica/ruler README, read 2026-12-04)
- Headline: "Ruler: Centralise Your AI Coding Assistant Instructions"
- Subheadline: none. The page opens with a "Beta Research Preview" notice, then "Why Ruler?": "Managing instructions across multiple AI coding tools becomes complex as your team grows."
- Claim: "Ruler solves this by providing a **single source of truth** for all your AI agent instructions, automatically distributing them to the right configuration files."
- Type: problem ("inconsistent guidance", "duplicated effort", "context drift") then category. Speaks to a team. Expects moderate knowledge; the agent table lists 30+ tools by identifier.

## Offer

| | rulesync | Ruler |
|---|---|---|
| Price | Free, MIT | Free, MIT |
| Install | `npm install -g rulesync`, Homebrew tap, or single binary; then `rulesync init` and `rulesync generate --targets "*" --features "*"` | npm package `@intellectronica/ruler`; `.ruler/` directory of Markdown plus `ruler.toml`; `ruler apply` |
| Setup cost | Learn the `.rulesync/` source layout; `import` converts existing files; `convert --from cursor --to copilot,claudecode` does a one-shot conversion with no source folder | Move rules into `.ruler/`; generated files can be auto-added to `.gitignore` |
| Covers | rules, ignore files, MCP, commands, subagents, skills, hooks, permissions, "checks" | rules, MCP propagation, skills, subagents (no hooks; see Ruler issue #819 below) |
| Limits | Generated files are owned by rulesync; hand edits are overwritten (see Hate quotes) | Same; `.bak` backups and `.gitignore` edits by default |

No paid tier, no trial, no refund policy: nothing to pay. Hidden cost is time: tool-support tables change weekly (rulesync's tracker has dozens of "Follow up <tool> upstream updates" issues from July to October 2026).

## Proof shown first

- rulesync: README badges first: CI, npm version, npm downloads, "Mentioned in Awesome Claude Code", "Mentioned in Awesome Gemini CLI", a GMO OSS programme badge. The site shows no logos, no counts, no testimonials. A `guide/case-studies` page exists in the site's file list; I did not read it.
- Ruler: CI badge, npm version, MIT badge, then an animated demo GIF credited to a third-party course author. No logos or counts.

## Reviews summary

Counts below are of the new quotes plus the existing ones I cite.

| Tag | Existing quotes | New quotes (rulesync / Ruler / same-kind) | What they say |
|---|---|---|---|
| Love | #54, #55 (pain the tools solve; no tool named) | 1 / 1 / 0 | Ruler "helps" for MCP servers; rulesync suggested by an outsider as the way to keep rules in step |
| Hate | #14, #15, #17, #18, #86, #87 (pain that remains after any tool; no tool named) | 5 / 6 / 2 | Generated files overwrite hand edits; coverage chases every tool's changes; gaps (no hooks) |
| Switched away | #87 (centralised repo plus symlinks) | 0 / 1 / 2 | Ruler's maintainer says he does not use it; users say symlinks, `@AGENTS.md` or an agent can do the job |
| Almost didn't buy | none | 0 / 1 / 2 | "yet another tool to install"; "different models need different prompts" |

**Finding:** the strongest voice against the category is Ruler's own maintainer (quote 1 below). Several reviewers say the need shrank once Claude Code, Codex and Cursor read `AGENTS.md`; one Reddit thread about Claude Code's native `AGENTS.md` support had a top reply "I would just symlink and call it a day."

### New quotes: rulesync

**Love**

1. "Since agent rule formats differ across tools (e.g., Cursor, Claude Code, Gemini CLI), we could use **rulesync** to generate and synchronize rules automatically"
   Contributor proposing agent rules for an open-source repo, GitHub issue on trinodb/trino-gateway, 2026-02-19 — https://github.com/trinodb/trino-gateway/issues/929

**Hate**

2. "In global mode, `rulesync generate` takes ownership of the whole output file, so any content a user added by hand to `~/.codex/AGENTS.md` (or `~/.zcode/AGENTS.md`, `~/.AGENTS.md`, `~/.claude/CLAUDE.md`) is silently discarded on the next run."
   rulesync user, GitHub issue on dyoshikawa/rulesync, 2026-11-26 — https://github.com/dyoshikawa/rulesync/issues/4010

3. "Adopting rulesync currently means moving all of that into `.rulesync/rules/` first, and losing anything added afterwards without warning."
   Same issue, same user, 2026-11-26 — https://github.com/dyoshikawa/rulesync/issues/4010

4. "When generating the `codexcli` MCP feature in global mode, Rulesync replaces the whole `mcp_servers` table of `~/.codex/config.toml` with the servers declared in `.rulesync/mcp.jsonc`. Entries that the Codex desktop app itself writes into that table … are deleted on every `rulesync generate`."
   rulesync user, GitHub issue on dyoshikawa/rulesync, 2026-11-29 — https://github.com/dyoshikawa/rulesync/issues/4025

5. "With `delete: false`, a companion file removed from `.rulesync/skills/<name>/` stays in `.claude/skills/<name>/` forever, and `generate --check` reports "All files are up to date" (exit 0)."
   rulesync user, GitHub issue on dyoshikawa/rulesync, 2026-11-28 — https://github.com/dyoshikawa/rulesync/issues/4015

6. "`.rulesync/rules/` in this repo is documented as the org's canonical AI coding rules source, but it reaches no application repo."
   Maintainer of an organisation's shared `.github` repo, GitHub issue on ForumViriumHelsinki/.github, 2026-08-20 — https://github.com/ForumViriumHelsinki/.github/issues/111 (the same issue says: "`npx rulesync@latest generate` works again on `main` as of #107 (the retired `geminicli` target was migrated to `antigravity-cli`…")

Support churn, from the tracker itself: rulesync's most-commented open issues (38, 29, 29 comments) are the maintainer's "Follow up <tool> upstream updates" lists, for example "Follow up Claude Code upstream updates: dynamic workflows (.claude/workflows/) unsupported…" (2026-08-13, https://github.com/dyoshikawa/rulesync/issues/2664). Not a user quote, so not counted.

### New quotes: Ruler

**Love**

7. "Yes, for MCP servers there's still no good standard. Ruler helps with that. I happen to not use MCPs much, but for a setup that is MCP-heavy that can help."
   Ruler's maintainer, Hacker News comment, 2026-02-03 — https://news.ycombinator.com/item?id=46873278

8. "Right now I'm using ruler to automate generating these files for all standards as a necessary evil, but I don't envision this problem being solved soon. Especially because these coding agents also use different styles for consuming MCP configs." (Love, reluctant)
   Developer using Claude Code, Gemini and Aider, Hacker News comment, 2025-08-20 — https://news.ycombinator.com/item?id=44957529

**Hate**

9. "`git add worktree` only copies the committed files of the source branch and the applied ruler agents instructions aren't automatically picked up."
   Ruler user, GitHub issue on intellectronica/ruler, 2026-06-18 — https://github.com/intellectronica/ruler/issues/586

10. "An option to disable .bat would be useful. Most of us work with git, so it's not very useful if you don't add the generated files to .gitignore." (the issue title says `.bak`; the body says `.bat`)
    Ruler user, GitHub issue on intellectronica/ruler, 2026-02-05 — https://github.com/intellectronica/ruler/issues/375

11. "The agents I use have native support for skills and I'd like to disable the skillz mcp from being setup in my ruler.toml."
    Ruler user, GitHub issue on intellectronica/ruler, 2026-01-09 — https://github.com/intellectronica/ruler/issues/344

12. "`[ruler:verbose] Skipping external MCP config for Gemini CLI - handled internally by agent` this doesn't make any sense, the gemini-cli doesn't have a way to add mcp in the tui"
    Ruler user, GitHub issue on intellectronica/ruler, 2025-10-01 — https://github.com/intellectronica/ruler/issues/256

13. "I think this feature would be quite useful, as it allows an Agent to trigger hooks at specific stages. … Checks could be executed at a certain stage; if they fail, feedback messages could be sent back to the Agent to continue making corrections."
    Ruler user asking for hook support, GitHub issue on intellectronica/ruler, 2026-11-22 — https://github.com/intellectronica/ruler/issues/819 (open)

14. "Ruler (intellectronica/ruler): one `.ruler/` dir fans out to 30+ agents; no glob scoping, no hooks, every agent gets the same concatenation"
    Author of a rules package comparing prior art, GitHub issue on dubbl-a/house-rules, 2026-09-20 — https://github.com/dubbl-a/house-rules/issues/56

15. "The next `ruler apply` overwrites that edit, and both files already come from one source, `.ruler/`."
    Maintainer of an agent-config checking tool, GitHub issue on LF-Decentralized-Trust-labs/gitmesh, 2026-10-19 — https://github.com/LF-Decentralized-Trust-labs/gitmesh/issues/505

**Switched away**

16. "Looks very similar. That's good - diversity and more options are good. But ... as the author and maintainer of Ruler I can tell you that I don't use it and I don't recommend using it (or this new tool). In almost all cases it isn't necessary anymore - most agents support AGENTS.md (or at least a hack like `@AGENTS.md` in CLAUDE.md), and Agent Skills are the best way to customise agents and are available everywhere now. There are some corner cases where using a tool like Ruler may still make sense, but if in doubt, you probably don't need it."
    Ruler's maintainer, Hacker News comment, 2026-02-03 — https://news.ycombinator.com/item?id=46869736

**Almost didn't buy**

17. "Using projects like ruler for some reason doesn't stick (yet another tool to install, yet another cognitive debt to pay)."
    Claude Code user, Hacker News comment, 2025-09-03 — https://news.ycombinator.com/item?id=45113730

**Love (neutral, useful as a pointer)**

18. "Library to help with this. Not great that a library is necessary, but useful until this converges to a standard (if it ever does)."
    Developer, Hacker News comment, 2025-07-23 — https://news.ycombinator.com/item?id=44657456

(Quotes 7, 8, 18 are lukewarm. I tag them Love because the writer says it helps; each also says the tool should not be needed.)

### New quotes: tools of the same kind (LNAI, in the Show HN where Ruler was compared), 2026-02-03

The thread https://news.ycombinator.com/item?id=46868318 has 70 points. The objections apply to the whole category, Ruler and rulesync included.

**Switched away**

19. "I'm now at a point where I can tell Claude/GPT to "take this skills and prompts repo and adapt them to this project" and it will just do it and out all the files in the right place… so a tool to do this seems redundant right now."
    Developer using Claude and GPT, Hacker News comment — https://news.ycombinator.com/item?id=46874032

20. "I've been using chezmoi to manage dot files, that should be enough to handle AI config too. It's easier to just have one tool do all of that."
    Developer, Hacker News comment — https://news.ycombinator.com/item?id=46869365

**Almost didn't buy**

21. "it's a good thing the different agents use different files, different models needs different prompts. Using the same system/user prompts across all three will just give you slightly worse results in one of them, instead of getting the best results you can from each one of them."
    Developer who runs four agents on the same task, Hacker News comment — https://news.ycombinator.com/item?id=46869259

22. "I need to install npm in order to use AI agents? No, thanks."
    Developer, Hacker News comment — https://news.ycombinator.com/item?id=46872738

**Hate (about the category)**

23. "Yes, just softlink (or @-mention). I'm more concerned about incompatible file formats (eg. with skills)."
    Developer replying to Ruler's maintainer, Hacker News comment — https://news.ycombinator.com/item?id=46869849 (the thread's own answer to "when is a tool still needed": MCP, permissions, sub-directory rules, skill formats)

### Adjacent quotes: people who solve it without a tool (5)

None name rulesync or Ruler. Reddit, date not shown for all five.

- "Symlinking CLAUDE.md to AGENTS.md is what I do. Works perfectly." Claude Code user, r/ClaudeCode "Pointing CLAUDE.md to AGENTS.md" — https://www.reddit.com/r/ClaudeCode/comments/1r9zx34/ (32 upvotes on that comment)
- "My colleagues have expressed issues with using the symlinks for some of their applications, so we've swapped to the simpler @AGENTS.md and have had less trouble." Team member, same thread.
- "One heads-up for anyone on Windows: symlinks there need Developer Mode or an admin prompt, and Git for Windows checks them out as a small text file containing the path unless core.symlinks is turned on." Developer, r/codex "If you use both Codex and Claude Code how do you keep the instructions in sync?" — https://www.reddit.com/r/codex/comments/1x2wkid/
- "Symlinking handles AGENTS.md fine, but the skills folders have the same two-copies problem and they're easier to forget." Developer, same thread.
- "i use single system AGENTS.md file that is symlinked to opencode, codex, claude code its working correctly the way i wanted it for all 3 so switching tools doesnt affect that much in my workflow." Developer, r/ClaudeAI "Claude Code is getting native AGENTS.md support!" — https://www.reddit.com/r/ClaudeAI/comments/1wjxvwz/ (15 upvotes)

## Real strength

Breadth of targets and one source of truth for MCP servers, skills and subagents across 25 to 60 or more tools. Customers confirm it only for the cases where plain `AGENTS.md` and a symlink do not work: MCP config, per-tool formats, permissions (quotes 7, 8, 23; the Ruler maintainer's "corner cases"). Both tools are widely installed (rulesync about 430k weekly, Ruler about 200k). Neither shows evidence that the rules they distribute are followed; Ruler has an open request for hooks (quote 13), and rulesync lists "hooks" and "checks" in its feature table. I did not test either tool.

---

# D. Linters for rules files

## Based on

| Source | What I read | Count |
|---|---|---|
| GitHub READMEs: `samilozturk/agentlint`, `Uky0Yang/agent-rules-lint`, `agent-sh/agnix` | promise, checks, install | 3 |
| agnix docs site `agent-sh.github.io/agnix/` | page title and structured data only (Docusaurus, JS-rendered) | 1 |
| npm and PyPI stats; GitHub and npm search for "lint CLAUDE.md", "AGENTS.md lint" | about 15 packages and repos listed | |
| GitHub issues of the four tools | agnix 3 issues from outside users, ctxlint 1, agentlint 0, agent-rules-lint 0 | 4 |
| Hacker News | agnix Show HN (2026-02-12) and 3 comments about CLAUDE.md paths and lint | 4 |
| Reddit through the Executor app | about 10 threads where someone posts a rules-file linter, plus 5 comment threads | 10 threads |

**Blocks:** none. The agnix docs site gave only its page title and metadata to a plain fetch, so I used the README for its promise. `pypistats` gave agent-rules-lint downloads; `agent-rules-lint` is not on npm.

**New quotes: 8** on the category (Love 3, Hate 3, Switched away 2). None names agentlint or agent-rules-lint from a user other than their maker. I stopped at 8 on purpose: nobody in the audience asks for these tools.

## Does this category matter?

Barely. The tools exist, but demand is thin, and the audience says "lint" and means code lint.

- Supply is large: I found at least 12 separate repos or packages with this idea (agnix, ctxlint, agentlint, agent-rules-lint, cclint, agents-lint, agents-md-lint, driftlint, instrlint, context-drift, ctxcap, agenteval and more).
- Demand is small: the two requested tools have 33 and 1 stars and 136 and 58 downloads a week. Reddit posts by makers of rules-file linters in the last year have 0 to 13 comments each; I saw no thread where a reader says "I use X".
- One tool is a real exception: agnix, 511 stars, created 2026-01-30, active daily, bots open an issue for every release of the agents it tracks, one outside user filed a rule request on 2026-12-03. Its Show HN (2026-02-12, https://news.ycombinator.com/item?id=46983879) got 1 point and no replies.
- The audience's own words (existing #40, #47, #66-#75, #103) are about moving a rule into a code lint, a hook or a test. They do not ask for a check on the rules file. The linter-for-rules-file idea answers a different question: "is my CLAUDE.md valid and not stale?", not "did the agent follow it?"

Keep this to one line on the landing page, if at all. Not a competitor for a first-visit headline; closest to Words With Agents' loadsheet (what a file costs in context) and glosslint (checks product words), and to the "move prose into checks" claim.

## Stats (read 2026-12-04)

| Tool | Stars | npm or PyPI last week | Created | Notes |
|---|---|---|---|---|
| agnix (`agent-sh/agnix`) | 511 | 69,583 (`agnix`, same maintainer as README's package) | 2026-01-30 | Rust; "764 rules"; CLI, LSP, VS Code and JetBrains plugins, GitHub Action; MIT or Apache-2.0 |
| ctxlint (`YawLabs/ctxlint`) | 13 | 42,543 (`@yawlabs/ctxlint`) | not read | downloads far above stars; likely CI use |
| cclint (`carlrannaberg/cclint`) | 22 | 2,931 (`@carlrannaberg/cclint`) | 2025-08-21 | Claude Code projects |
| driftlint (`alifurkangokce/driftlint`) | 62 | not read | 2026-08-11 | claims in CLAUDE.md the code no longer supports |
| agents-lint | not read | 864 | | stale references in AGENTS.md |
| agents-md-lint | not read | 173 | | validates, scores, autofixes AGENTS.md |
| agentlint (`samilozturk/agentlint`) | 33 | 136 (`@agent-lint/cli`), 31 (`agentlint`) | 2026-02-28 | last push 2026-04-08 |
| agent-rules-lint (`Uky0Yang/agent-rules-lint`) | 1 | 58 (PyPI; 240 last month) | 2026-06-29 | Python; last push 2026-11-18 |

The user named agentlint and agent-rules-lint; the bigger one is agnix, then ctxlint. Treat download counts as upper bounds (CI installs).

## Promise

**agnix** (README at https://github.com/agent-sh/agnix, read 2026-12-04)
- Headline: "agnix. Lint agent configurations before they break your workflow"
- Subheadline: "Catch broken agent configs before your AI tools silently ignore them. 764 rules across Claude Code, Codex CLI, OpenCode, Cursor, Copilot, and more - validating CLAUDE.md, SKILL.md, hooks, MCP configs, and other agent files."
- Type: problem plus proof (the rule count). Speaks to developers who use several agent tools. Expects knowledge of SKILL.md, hooks and MCP config. Its "Why" section cites Vercel's finding that skills "invoke at 0% without correct syntax" and a Stack Overflow survey.

**agentlint** (https://github.com/samilozturk/agentlint, read 2026-12-04)
- Headline: "Agent Lint. ESLint for your coding agents."
- Subheadline: "Bad context = bad code." then "Keep `AGENTS.md`/`CLAUDE.md`, skills, rules, workflows, and plans well-structured, up to date, and aligned with the codebase."
- Type: category by analogy ("ESLint for..."). Speaks to developers who use coding agents daily; low jargon.

**agent-rules-lint** (https://github.com/Uky0Yang/agent-rules-lint, read 2026-12-04)
- Headline: "agent-rules-lint"
- Subheadline: "Lint AI agent instruction files before they confuse your coding agent."
- Type: category plus problem. Checks: secrets, risky shell and Git commands, prompt-injection-like language, vague language, files that are too long, "a small set of obvious contradictory rules". Speaks to developers and CI owners.

## Offer

All three are free and open source (agnix: MIT or Apache-2.0; agent-rules-lint: MIT; agentlint: read as free on npm). agnix asks for GitHub sponsorship in its README. No paid tier, trial or limits on any of them. Setup: one command each (`uvx agent-rules-lint .` for the Python one; `agent-lint init` then `scan` for agentlint, which also writes MCP config; `agnix` CLI or an editor plugin). Hidden cost: agnix's rule set grows with each agent release, so a lint pass can start failing after an agent update.

## Proof shown first

- agnix: npm, crates.io, release and CI badges, "Mentioned in Awesome Claude Code" badge, a sponsor button, a rule count, an online playground and a blog post. No logos, no testimonials.
- agentlint: a scan screenshot (SVG), a with-and-without table, links to npm and GitLab. No counts.
- agent-rules-lint: PyPI, Python-version, CI and MIT badges. No counts.

## Reviews summary

| Tag | Existing quotes | New quotes | What they say |
|---|---|---|---|
| Love | #57, #63 (problem the linters name: silent failures, rotting rules) | 3 | The problem (drift between files, stale paths) is real; a user contributed a rule to agnix |
| Hate | #62, #64 (the files grow and rot) | 3 | A false stale warning on a symlinked CLAUDE.md; "it is documentation that goes out of date"; contradictions only noticed later |
| Switched away | #40, #66, #68, #73, #75, #103 (from prose to hooks and checks) | 2 | "Move every rule that actually matters out of prose and into something the agent can't skip" |
| Almost didn't buy | #80, #83 (doubt that a rules file helps at all) | 0 | none new |

### New quotes

**Love**

1. "We hit this in practice. Two skills that explained the syntax in their bodies became unloadable, and one of them gated edits to other skills, so the repair had to happen outside Claude Code."
   agnix user filing a new rule request, GitHub issue on agent-sh/agnix, 2026-12-03 — https://github.com/agent-sh/agnix/issues/1932 (4 comments; the only outside rule request from the last month)

2. "the drift between AGENTS.md and CLAUDE.md is way more common than people admit, this fills a real gap."
   Reddit commenter on a post by a maker of a rules-file linter, r/ClaudeAI, date not shown — https://www.reddit.com/r/ClaudeAI/comments/1rhz69h/ (1 upvote; 2 comments on the thread)

3. "Dead file references burned me so many times before I figured out what was happening. My CLAUDE.md had skill references pointing to files I'd refactored earlier and Claude would just... confidently do the wrong thing, no errors, no warnings."
   Developer who also sells a rival tool (aspens), r/ClaudeAI, date not shown — https://www.reddit.com/r/ClaudeAI/comments/1sbo509/ (confirms the pain; sells a rival)

**Hate**

4. "`AGENTS.md` was updated yesterday, and ctxlint does not report it as stale. But `CLAUDE.md`, a symlink to the same file, is reported as "Last updated 31 days ago"."
   ctxlint user (v0.30.0), GitHub issue on YawLabs/ctxlint, 2026-12-02 — https://github.com/YawLabs/ctxlint/issues/93

5. "My concern with hardcoding paths inside a doc, it will likely become outdated as the codebase evolves."
   Developer, Hacker News comment, 2025-11-02 — https://news.ycombinator.com/item?id=45790101

6. "the surprise was AGENTS.md had drifted into saying bun while CLAUDE.md still said pnpm. agent loads both fine and picks one, but you only notice when something downstream gets weird."
   Developer, r/ChatGPTPro, date not shown — https://www.reddit.com/r/ChatGPTPro/comments/1t6q038/ (the thread's maker-of-linter replies are not counted)

**Switched away**

7. "Keep the shared rules in Git next to the code and review changes to them like any other PR. Then move every rule that actually matters out of prose and into something the agent can't skip: a lint rule, a dependency-cruiser config, a test, a pre-commit hook. Prose decays, enforcement doesn't."
   Developer, r/ClaudeAI "How do you keep CLAUDE.md / agent rules synced across a team without prompt drift?", date not shown — https://www.reddit.com/r/ClaudeAI/comments/1xhn6y9/

8. "If a rule really must hold (error handling, banned deps), enforce it with a lint rule or a hook instead of hoping the model remembers."
   Developer, same thread.

**Almost didn't buy**

None new. Doubt that a rules file helps at all is already in #80 and #83.

### Makers, not users (not counted as reviews)

In the year to 2026-12-04, Reddit posts by people who built a rules-file linter and posted it: agenteval (r/ClaudeAI, 9 comments), a CLAUDE.md-vs-AGENTS.md contradiction linter (r/ClaudeAI, 4 comments), a linter for the "maintenance trap" (r/ChatGPTPro, 10 comments), agents-lint (r/npm, 0 comments), a SKILL.md validator (r/ClaudeCode, 13 comments), a Toolbox linter (r/ClaudeWorkflows, 0 comments), a CLAUDE.md linter built by an AI agent (r/ClaudeAI, 6 comments). The agnix author's own Show HN: "I built agnix because I kept losing time to the same class of bug: AI tool configs that are almost right but silently wrong." (Hacker News, 2026-02-12; existing quote #57 is the same story).

## Real strength

Catching silent format failures that no agent reports: a skill with the wrong name or frontmatter, invalid YAML in Cursor rules, hooks on the wrong event, dead file paths. agnix is the one that shows traction (511 stars, steady release tracking, an editor plugin, outside rule requests). Customers confirm the pain (quotes 1, 2, 3, 6) but not that they use a lint tool. Closest to Words With Agents' own checks, but it checks the file; it does not check that the agent obeyed the rule.

---

# Patterns

1. **Both categories answer "the files are a mess", not "the agent ignored the rule".** Sync tools keep the same text in many places; rules-file linters keep that text valid. Neither moves a rule from prose into a check that fails. The only mention of that gap in these tools' own trackers is one Ruler user asking for hooks (Ruler #819, 2026-11-22).
2. **The need for sync is shrinking and its builders say so.** Ruler's maintainer (2026-02-03): "if in doubt, you probably don't need it". Claude Code reading `AGENTS.md` natively got a thread of 135 comments with a top-line summary of "laughably small, long-overdue" and replies like "I would just symlink and call it a day." What still needs a tool: MCP config, permissions, per-tool skill formats (quotes 7, 8, 23).
3. **Overwriting is the common complaint about sync tools.** Four of the five new rulesync Hate quotes and one Ruler quote are about generated output replacing hand-written content or being left stale (rulesync #4010, #4015, #4025; Ruler gitmesh #505). This supports a "thin adapters, do not own the file" claim, but I only read issues, I did not test.
4. **Rules-file linters have makers but few users.** At least 12 tools, one with real traction (agnix), the two requested ones with 33 and 1 stars. No quote in the 108 existing ones names any of them. Skip this category on the page; at most name agnix once.
5. **The audience's word for the fix is "lint rule", "hook", "test".** Quote 7 above and existing #40, #47, #66, #68, #75, #103 say it. That is Words With Agents' manifesto in the audience's own words, and it is not what either competitor category sells.
6. **Real numbers to quote:** rulesync 1,685 stars and about 430k weekly downloads; Ruler 3,008 stars and about 197k weekly; agnix 511 stars and about 70k weekly; agentlint 33 stars and 136 weekly; agent-rules-lint 1 star and 58 weekly (all read 2026-12-04). Do not claim the downloads as users.
7. **Gaps in my research.** No G2, Capterra or Product Hunt reviews exist for these tools. Reddit comments came without dates. No quote from a paying or team customer of any of them; the only voices on rulesync are people filing bugs and one repo proposing it.
