# Proof library: Words With Agents

Based on: `product.md`, `features.md`, `competitors.md` (The sentence, Proof needed, Gaps), `pages/homepage/brief.md`, `research/icp.md`, `research/findings.md`, `research/data/*`, `manifesto-v24.md`. Fresh reads on 2026-12-04: GitHub REST API (`repos/words-with-agents/<repo>`, org), npm registry (`npm view`) and `api.npmjs.org/downloads/point/last-week/<pkg>`; vite-doctor 0.3.3 and glosslint 0.2.3 run locally on fixtures under `/tmp/wwa-proof` (copies of the fixture files and the raw output are in `proof/fixtures/` and `proof/data/`). Stage is `live`, but there are no customers and no survey: no testimonials exist, and none are borrowed from the quotes about other tools. No analytics or database was queried (none exist for the org).

Decisions taken on Maxi's behalf (he asked to run through without stopping; the skill's default each time):
- Claims list below stands as drafted (no claim added or cut by the student).
- No testimonials and no logos: there are none to use. The research quotes about hooks, docs tools and sync tools stay out of this file.
- No analytics or database queries: no access, none needed.
- Numbers: GitHub stars and npm downloads, read 2026-12-04, rounded down.
- Founder proof: public facts only.
- Screenshots: only of real output I ran, rendered from the saved text.

## Claims

| # | Claim | Proof | Status |
|---|---|---|---|
| 1 | The sentence: the check comes already written, and it fails when the agent gets it wrong (vs adding another line to CLAUDE.md) | Run 1 and run 2 below; screenshots `vite-doctor-nuxt0026-failing.png`, `glosslint-avoid-finding.png`; data files in `data/` | weak |
| 2 | The checks are real and used: vite-doctor 27,000+ npm downloads a week | Numbers table (npm, 2026-12-04) | found, with a limit (see Numbers) |
| 3 | The org has a set of working tools, not one | 8 public repos, 6 on npm, all MIT on npm (Numbers, Repos table) | found |
| 4 | Everything is free and open source; following is one click and can be undone | `product.md` offer; GitHub API shows 8 of 8 repos public, license MIT on 7 (glosslint API shows none, see Open for Maxi) | found |
| 5 | The org states a stance (the manifesto) | `manifesto-v24.md`, Drop link in `product.md` (HTTP 200 on 2026-12-04) | found, as a document, not as a result |
| 6 | Checks what the agent did, not what the file says (gap 1) | Runs 1 and 2 show findings on code and docs; vite-doctor's agent report (`data/vite-doctor-agent.txt`) | weak: two fixtures, not real projects |
| 7 | You don't write the script (gap 2) | Runs 1 and 2: no config was written; vite-doctor found it with defaults; glosslint needed a glossary file | weak: true for vite-doctor, half true for glosslint |
| 8 | Fewer lines in your rules file (objection: "a minimal 30-line rules file") | None | missing |
| 9 | Not noisy (objection #84: false positives) | None | missing |
| 10 | Works in CI, the agent can't skip it (objection #75, #77) | Run 1b: exit code 1 with `--max-warnings 0` | weak: shown for vite-doctor only; default exit is 0 on a warning |
| 11 | What each rule, skill or MCP server costs in context (loadsheet, gap 3) | loadsheet README text only; no output run | missing |

Toned down:
- "the check fails when the agent gets it wrong" -> "fails on a rule that was in the file" for vite-doctor, only with `--max-warnings 0` (run 1b). On a warning vite-doctor exits 0. The page must not say "fails" without that flag in the copy or a note.
- "you write no script" -> "vite-doctor needs no config; glosslint needs one glossary file". Not "nothing to write".
- "used by developers" -> "27,000+ npm downloads a week for vite-doctor". Downloads include CI and mirrors, so they are not users, and the ICP notes most likely do not meet the org (`icp.md`).
- Objections 8 and 9 (fewer lines, false positives): cut from the page until measured. Suggestion in Missing.
- Claim 11 (context cost): leave it out of the homepage, or say only what the README says in one plain line, no number.

Cut: any claim of "catches what agents miss" as a rate (no measurement of how often agents make the mistake); any "works with every agent" (competitors all claim it, and no run covers it); any claim that tools are "trusted" or "loved" (no outside quote exists).

## Runs

Both runs are on fixtures I wrote on 2026-12-04, not on a real project. The rule text in the CLAUDE.md fixture is my wording of the Nuxt data-fetching advice (a common rule in the research quotes' theme), not a copy of a real person's file. The glosslint fixture is the bike-share example from glosslint's own `examples/basic`, with the rule written as an AGENTS.md line. Say "example", not "real project", wherever these appear.

### Run 1: vite-doctor 0.3.3 (npm), Nuxt 4.7.1, Vue 3.5.47

Fixture `fixtures/CLAUDE.md` (the rule), `fixtures/app-pages/index.before.vue` (the code):

> Fetch data in pages with `useFetch` or `useAsyncData`. Never call `$fetch` or `fetch` at the top of `<script setup>`; it fetches twice (server, then client) and can cause hydration mismatches.

The page code awaits `$fetch` at the top of `<script setup>`. Command and output (`data/vite-doctor-text.txt`, screenshot `screenshots/vite-doctor-nuxt0026-failing.png`):

```
$ vite-doctor . --format text
Detected: Nuxt 4.7.1 + Vue 3.5.47
Summary
  0 blockers, 0 errors, 1 warnings, 0 info
  Codes: NUXT0026 ×1

NUXT0026  Use Nuxt data fetching primitives for SSR render data · 1 Diagnostic · heuristic-high
  [NUXT0026] This fetch runs in setup for SSR-rendered data. Use useFetch() or useAsyncData() to avoid duplicate fetching and hydration issues.
  ├▶ fix: Replace with await useFetch(...) or await useAsyncData(key, () => $fetch(...)).
  ╰▶ see: https://vite-doctor.onmax.me/diagnostics/NUXT0026
    rule: nuxt/fetch/no-raw-fetch-in-setup
    source: app/pages/index.vue:2:21
    confidence: heuristic-high
```

- Run 1b, exit code (`data/vite-doctor-exit.txt`): `vite-doctor . --max-warnings 0` exits 1. The plain run exits 0 (the warning does not fail it).
- Run 1c, after the fix (`fixtures/app-pages/index.after.vue`, `data/vite-doctor-after-fix.txt`): `0 blockers, 0 errors, 0 warnings`, exit 0.
- Run 1d, agent format (`data/vite-doctor-agent.txt`): `--format agent` prints one JSON line with the rule, location (`app/pages/index.vue:2:21`), remediation and the commands to verify and rerun. This is the "help the agent fix it" part (gap 5), shown as output, not as a measured effect on an agent.
- Limits found: the confidence is `heuristic-high`, not proven. A second rule I tried (`vite/define/no-secret-define`, a secret in `vite.define` inside `nuxt.config.ts`) did not fire, so I did not use it and the fixture is not kept. Do not claim secret leaks are caught in Nuxt configs.
- The rule file ties to the doc: the output links to https://vite-doctor.onmax.me/diagnostics/NUXT0026 (site returned 200 on 2026-12-04).

### Run 2: glosslint 0.2.3 (npm)

Fixture `fixtures/glosslint-AGENTS.md` (the rule), `fixtures/glosslint-glossary.md`, `fixtures/riding.md`:

> Use the word "dock" for the powered stand where a bike is locked. Never write "rack" or "bay"; racks are unpowered. Terms live in `.agents/glossary.md`.

`docs/riding.md` says "return it to a free rack". Output (`data/glosslint-check.txt`, screenshot `screenshots/glosslint-avoid-finding.png`):

```
$ glosslint check docs
[GLOSSLINT_AVOID] "rack" in docs/riding.md:3:56
├▶ why: Racks are unpowered.
├▶ fix: Use "dock": "Unlock a bike at any station, then return it to a free dock when you finish."
╰▶ term: Dock, a powered stand where one bike is locked.

1 finding in 1 of 1 file.
exit code: 1
```

The same finding is shown in glosslint's own README (from its `examples/basic`), so this run only confirms it on a fresh install.

### What the runs prove and don't

- They prove: a rule written in prose in a rules file can be re-stated as a check that points at the line and says how to fix it (found).
- They don't prove: that an agent broke the rule (the bad lines are written by me), how often agents do, how many rules in a real CLAUDE.md can be moved this way, or that the check is not noisy.
- A stronger version needs a real session: an agent that actually wrote the bad line, then the failing output. See Missing.

## Testimonials

None. No customer, survey or outside quote about the org's tools exists (`icp.md`: "No customer quotes exist yet"; none of the 108 research quotes names a tool of the org). The quotes in `research/` come from people using other tools and are not testimonials. Do not put them on the page as ours. Public reviews: no G2, Capterra or Product Hunt pages for the org's tools (`competitors.md`).

## Numbers

All read 2026-12-04 (GitHub REST API, npm). Page copy should round down.

| Number | What it counts | Source | Date |
|---|---|---|---|
| 27,000+ | vite-doctor npm downloads, last week (27,757) | api.npmjs.org point/last-week | 2026-12-04 |
| 16,000+ | readerly npm downloads, last week (16,247); mostly installed as a dependency (assumption from `usage.md`) | api.npmjs.org | 2026-12-04 |
| 1,200+ | glosslint npm downloads, last week (1,239) | api.npmjs.org | 2026-12-04 |
| 900+ | loadsheet npm downloads, last week (933) | api.npmjs.org | 2026-12-04 |
| 700+ | is-mcp-ok npm downloads, last week (775) | api.npmjs.org | 2026-12-04 |
| 200+ | fleetrc npm downloads, last week (261) | api.npmjs.org | 2026-12-04 |
| 37 | GitHub stars, vite-doctor (the most of any repo) | GitHub API | 2026-12-04 |
| 10 | GitHub stars, glosslint | GitHub API | 2026-12-04 |
| 8 | public repos in the org (the API shows 10 public repos in the org; I only checked these 8) | GitHub API orgs/words-with-agents | 2026-12-04 |
| 200+ | diagnostic codes in vite-doctor's code map across rule packs (231 `ruleId` entries in `src/core/diagnostic-code-map.ts`, including some for docs and workspace checks; not the same as "rules that run on your app") | local checkout, read 2026-12-04 | 2026-12-04 |

Cautions:
- Downloads include CI, mirrors and dependency installs. They show use, not users. Weekly numbers move; the page should say "last week" with a date or leave it out.
- Total stars across the org are tiny (37 + 10 + 2 + 2 + 1). Use the vite-doctor numbers; do not add stars up as an org total. The brief already says stars on single repos are not the goal.
- The 200+ diagnostics number is weak: the code map includes non-Nuxt packs and some internal codes. Prefer the per-pack count if used, after Maxi confirms (Open for Maxi).
- skillrc and fleethosts: npm shows them published at 0.1.0 but the download API returned "package not found" for both on 2026-12-04. Leave them out of any number until they show up.
- Changes since `usage.md` and `features.md` (same day, different times): none in downloads or stars; current npm versions are vite-doctor 0.3.3, glosslint 0.2.3, loadsheet 0.3.1, readerly 0.1.1. `features.md` lists older versions (vite-doctor 0.3.1, glosslint 0.2.2, loadsheet 0.1.7) and should be refreshed.

### Repos (2026-12-04)

| Repo | Created | npm latest | GitHub license field |
|---|---|---|---|
| vite-doctor | 2026-05-10 (npm 2026-05-13) | 0.3.3 | MIT |
| loadsheet | 2026-11-24 | 0.3.1 | MIT |
| glosslint | 2026-11-25 | 0.2.3 | none detected (npm says MIT; the repo has a LICENSE file and a NOTICE) |
| readerly | 2026-11-29 | 0.1.1 | MIT; the repo is public |
| fleetrc | 2026-11-16 | 0.2.0 | MIT |
| is-mcp-ok | 2026-12-03 | 0.1.1 | MIT |
| skillrc | 2026-12-04 | 0.1.0 | MIT |
| fleethosts | 2026-12-04 | 0.1.0 | MIT |

The org was created 2026-11-24 (GitHub API). Most of the tools are under two weeks old (weeks, not years): the page must not suggest a long track record. vite-doctor is the one with history (since May 2026).

## Founder story

Public facts only (no private story is used; see Open for Maxi).

- **Why I built it:** the org's own words are the GitHub description, "We build open-source tools to improve agent experience." (set 2026-11-30), and the manifesto: "A team and its agents share a world only when they share words" (`manifesto-v24.md`, v24). Treat the manifesto as the "why", quoted, not paraphrased.
- **My own result:** the tools' own repos carry an AGENTS.md each (vite-doctor 66 lines, glosslint 43, readerly 46) written for coding agents working on the tool. That shows the maintainers use agents on the tools, not what changed for them. No number.
- **Maxi's own words (Queue Q-633, 6 Dec 2026):** he picked «Las skills de Nuxt que escribí no ayudaban» («Escribí skills para que los agentes hicieran mejor código de Nuxt, las medí en más de 100 ejecuciones y no ayudaban»), and wrote: «Yo creo, principalmente, un poco de las dos, y también porque me estaba cansando de escribir siempre los mismos prompts, principalmente.» "Las dos" adds the other draft: agents repeated the same mistakes and AGENTS.md rules didn't fix it. Source for "more than 100 runs" in the founder story.
- **Background:** vite-doctor is the maintainer's older tool for Nuxt and Vite (first published May 2026); several tools came after the manifesto work in November 2026. The repos are under `words-with-agents` with MIT licenses. No names or employers are put here.

## Numbers about the problem

None collected from public studies in this step. The research file has quotes about the pain (31 of 108 about rules ignored) but those are counts of our own sample, not a study. Do not present "31 of 108" as an industry number. If the page needs one, add a public source later (Open for Maxi).

## Risk reversal

From `product.md`: free, open source, no account, no card; following costs one click and can be undone. Checked: the 8 repos are public on GitHub and 7 show MIT in the GitHub API; glosslint and vite-doctor are installable with one command on npm (both installed without an account on 2026-12-04). One catch: `product.md` says loadsheet has no license file; GitHub now shows MIT (Open for Maxi).

## Logos

None. No customer or user company is known. Do not show logos of Nuxt, Vite, Claude Code, Codex or Cursor as if they were customers or partners: the tools support those frameworks and agents, nothing more. If the page needs to name them, use plain text, not logos. `proof/logos/` is empty.

## Screenshots

| File | What it shows | Claim |
|---|---|---|
| screenshots/vite-doctor-nuxt0026-failing.png | Real `vite-doctor . --format text` output on the fixture: warning NUXT0026, fix line, rule id, file:line. Rendered from `data/vite-doctor-text.txt` in a dark terminal-style HTML page, captured with headless Chromium (the caption lines at the top say it is a fixture) | 1, 6 |
| screenshots/glosslint-avoid-finding.png | Real `glosslint check docs` output on the fixture: `GLOSSLINT_AVOID` finding with why, fix, term | 1, 6 |

Text versions: `data/*.txt`, source files: `fixtures/`. Not taken: the GitHub org page (no value without a logo or a README), the vite-doctor docs site, loadsheet or readerly output.

## Missing

- Claim 1/6: a real case. One real session where an agent broke a rule that was written in a real CLAUDE.md or AGENTS.md of a project Maxi owns, and the tool caught it, with the output. Get it by running vite-doctor on one of his real Nuxt projects (the one with the most agent commits) and keeping any finding that matches a line in its rules file; no one else's code.
- Claim 8: line count. Take one real rules file, mark which lines a check now covers, and write "N of M lines". Needs a real file.
- Claim 9: false positives. Run vite-doctor and glosslint on 3 real repos and count findings someone judged wrong. Do not use "not noisy" until then.
- Claim 10: an example in CI (a workflow file or pre-commit line with the exit code). The `--max-warnings 0` flag is documented in vite-doctor's docs; one real workflow run would make it found.
- Claim 11: run `loadsheet` on one real session folder and keep the table it prints, with the private paths removed. It is the least shown feature.
- First outside quote: the ICP suggests a two-question form linked from vite-doctor's CLI output and README; this is a tip, not a message to send now. Another route: read replies when a tool is posted.
- A public study for one problem number, if the page wants one.

## Open for Maxi

- Permission and facts only he has; none blocks the copy, each has a default the copy follows.
- Is readerly public? GitHub shows public and npm has 0.1.1 (16,000+ weekly downloads), but its README says "private while in development"? Recommend: the page treats it as public, and you fix the README line.
- Licence for glosslint: GitHub API shows none, npm says MIT. Recommend: leave "MIT" out of the copy for glosslint until GitHub shows it; loadsheet shows MIT on GitHub now but `product.md` says no license file, so say "open source" only until confirmed.
- May the page show the fixture output as an example? Recommend: yes, labelled "example project", with the 5-line rule text, since it is mine and not anyone's real file.
- Which real project can serve as the real case (claim 1)? Recommend: your own Nuxt app, with the output kept after you remove private paths.
- Your founder story: why you started, what changed for you, what in your background (years on Nuxt, roles). Recommend: write two plain sentences; until then the page uses only the manifesto and the repo history.
- OK to name Nuxt, Vue, Vite, Claude Code, Codex and Cursor in plain text on the page? Recommend: yes, as the things the tools support, no logos.
- Count to publish: 27,000+ weekly downloads for vite-doctor, with the date. Recommend: yes, but "last week, npm, 4 Dec 2026", since downloads include CI.
- Is the "200+ diagnostics" figure right to publish? Recommend: ask which number you use for rules that run on Nuxt apps (the docs site may have it), and cut the figure until then.
- Anything from DMs or replies on X or GitHub that you may quote with permission? Recommend: forward the ones you have the sender's OK for; none are used now.

## Org totals (added 2026-12-04, for the trust line, at Maxi's request on Q-588)

- **npm downloads, all org packages, week 2026-11-27 to 2026-12-03:** 47,212 (vite-doctor 27,757; readerly 16,247; glosslint 1,239; loadsheet 933; is-mcp-ok 775; fleetrc 261; skillrc and fleethosts not on npm). Source: https://api.npmjs.org/downloads/point/last-week/<pkg>, read 2026-12-04. Caveat: readerly is a dependency of other tools, so part of its downloads overlap with theirs; the sum is downloads, not users. Public form: "47,000+ weekly npm downloads".
- **GitHub stars, all org repos:** 52 (vite-doctor 37, glosslint 10, fleetrc 2, loadsheet 2, readerly 1, others 0). Source: `gh api orgs/words-with-agents/repos`, read 2026-12-04. Status: found, OK to use.
