# Proof library: Words With Agents

Based on: `product.md`, `features.md`, `brief.md`, `competitors.md`, `icp.md`, `findings.md`, GitHub organization and `LICENSE` file audit via `gh api repos/words-with-agents/<repo>/contents/LICENSE` and `gh api repos/words-with-agents/<repo>/license` (2026-12-11), `npm view` check of all 13 tool packages (2026-12-11), `vite-hub/drop` license verification (BSL 1.1), and live reads of Stack Overflow 2025 Developer Survey and Stanford HAI 2026 AI Index (2026-12-11). Zero reader surveys, zero analytics, and zero testimonials yet (stage: `pre-launch`). Quotes in `public-quotes.md` come from users of Claude, ChatGPT, and Copilot and are never used as testimonials for Words With Agents.

## Claims

| # | Claim | Source of claim | Proof | Status |
|---|---|---|---|---|
| 1 | Backed by real, inspectable MIT open-source tools (not prose-only hype) | `competitors.md` (The sentence), `features.md` | 11 non-placeholder MIT packages live on npm (9 at `0.1.0` or later; `whatfrees@0.0.1` and `whoasks@0.0.1` early releases) and 12 non-placeholder public tool repos on `github.com/words-with-agents` whose `LICENSE` files all begin with `MIT License` (Numbers rows 1–2; excludes placeholder `hookreply@0.0.0`). Note: guide-to-tool links are planned until starter guides publish. | **found** (tools live; guide links planned) |
| 2a | Published tools are free and open source under MIT | `product.md` (Offer), `competitors.md` | Verified via `gh api` on 2026-12-11: all 12 non-placeholder public tool repos hold an `MIT License` file at repo root, and all 11 published npm packages report `license = 'MIT'`. *(Note: GitHub's SPDX detector reports `glosslint` as `NOASSERTION` even though its `LICENSE` file and npm metadata are MIT.)* | **found** |
| 2b | Manual website is free, open access, with no account, no paywall, and public source | `product.md`, `brief.md` | Offer commitment only; `wordswithagents.com` currently serves only a live placeholder page (new manual not deployed; signed-out check pending) and `github.com/words-with-agents/website` is currently private | **missing** (launch-gated) |
| 3 | Practitioners distrust AI accuracy even as usage rises | `icp.md` (Pain) | Stack Overflow 2025 Developer Survey: 84% of developers use or plan to use AI tools, yet 46% distrust AI accuracy vs. 33% who trust it (`https://survey.stackoverflow.co/2025/ai`, 2026-12-11). *Developer sample only — weak for non-engineers; proves the trust gap exists, not that WWA solves it.* | **weak** (developers only; problem proof only) |
| 4 | "Most mistakes with agents have nothing to do with the model" (locked Problem H2) | `brief.md:28` (locked by Maxi) | Editorial point of view, not a statistical proof. Qualitative backing from `findings.md` (review/inspectability 32%, silent failures 31%, handoff scope 29%, external checks 26%), while quotes #13, #49, and #57 still blame model inconsistency or hallucination directly. Keep Maxi's locked H2 verbatim as a thesis statement, never cite a survey as proving "most." | **weak** (editorial thesis; no quantitative proof) |
| 5 | Three atomic starter guides ready to read at launch, usable inside Claude or ChatGPT without switching tools | `product.md`, `brief.md`, `competitors.md` (Proof needed) | Outlines only; PRs #1–#3 are paused coding-agent drafts. Launch is gated on publishing all three starter guides. | **missing** (launch-gated) |
| 6 | Seven-question map and plain-language glossary | `brief.md`, `features.md` | Seven-question outline exists in `features.md` (clickable preview only, no live guide pages yet); glossary is planned and unwritten | **missing** (preview / planned) |
| 7 | Cross-field applicability ("in any field") | `brief.md` (locked Hero Subhead), `icp.md` | 26 active first-person non-technical public quotes confirm shared pains across 10 fields (`findings.md`), but zero published non-software field cases exist on the site yet; healthcare, K-12/higher-ed teaching, and manufacturing have 0 quotes (`icp.md`) | **weak** |
| 8 | Active Discord community discussing each guide and collecting field cases | `product.md`, `brief.md` | Server not yet created; invite URL is a TODO in `brief.md:17` | **missing** (launch-gated) |

### Toned down and cut

- **Toned down:** "12 live npm packages" → **11 live non-placeholder MIT packages on npm (9 at `0.1.0` or later)** (`hookreply@0.0.0` is a 417-byte package whose npm description reads `"Placeholder."` — cut from shipped counts; `whatfrees` is `0.0.1` on npm as of 2026-12-11 even though its local repo has an unpublished `v0.1.0` tag).
- **Toned down:** "Open tools you can use today" → "Open-source tools linked inside guides where they help" (the 11 live npm packages are developer CLI/library tools, not end-user apps for non-engineers; non-engineers start with the plain guides inside Claude or ChatGPT).
- **Toned down:** "Proven across every field" → Keep Maxi's locked Hero Subhead ("for anyone working with AI agents, in any field") as the manual's editorial scope, and never claim published multi-industry case studies until non-software field cases exist.
- **Toned down:** Stack Overflow 2025 survey → Cite strictly as **developer** trust data (not "across teams"), and flag a non-engineer reliability statistic as missing.
- **Cut:** `hookreply@0.0.0` from shipped tool counts (npm placeholder).
- **Cut:** Claiming `is-skill-ok` is on npm (verified 2026-12-11: GitHub MIT repo only, HTTP 404 on npm).
- **Cut:** Claiming `vite-hub/drop` is open source on the homepage (verified `LICENSE` is Business Source License 1.1, limited to 2 users in production; omit Drop from the homepage unless relicensed or explicitly labeled source-available).
- **Cut:** Testimonials, reader counts, or "trusted by teams" sections (zero readers yet; pre-launch).

## Testimonials

None yet (`pre-launch`). Quotes in [public-quotes.md](../research/data/public-quotes.md) describe users of Claude, ChatGPT, and Copilot and are strictly problem research — never testimonials for Words With Agents.

*How to collect first testimonials after launch:* place a one-question feedback link at the bottom of each starter guide ("What changed in your workflow after trying this? Can we quote you by role on the site?") and harvest permission-tagged practitioner replies from the per-guide Discord threads.

## Numbers

| Row | Number | What it counts | Source | Date |
|---|---|---|---|---|
| 1 | 11 | Non-placeholder MIT packages live on npm (9 at `0.1.0` or later: `vite-doctor@0.8.0`, `loadsheet@0.4.1`, `glosslint@0.3.0`, `is-mcp-ok@0.3.0`, `fleethosts@0.3.0`, `fleetrc@0.2.0`, `skillrc@0.2.0`, `readerly@0.2.0`, `fleetjobs@0.1.0`; plus early `0.0.1` releases `whatfrees@0.0.1`, `whoasks@0.0.1`). Excludes placeholder `hookreply@0.0.0`. | `npm view <pkg> version license` (`https://www.npmjs.com/package/<pkg>`) | 2026-12-11 |
| 2 | 12 | Non-placeholder public tool repositories under `https://github.com/words-with-agents` whose root `LICENSE` file starts with `MIT License` (the 11 npm packages plus `is-skill-ok` on GitHub; excludes placeholder `hookreply`, `.github`, `skills`, `readerly-demo`, and private `website`). Note: 11 of 12 report GitHub SPDX `MIT`; `glosslint` reports `NOASSERTION` on GitHub SPDX despite its `MIT License` file and MIT npm metadata. | `gh api repos/words-with-agents/<repo>/contents/LICENSE` and `gh api repos/words-with-agents/<repo>/license` | 2026-12-11 |
| 3 | 50+ | Combined GitHub stars across the public `words-with-agents` tool repos (exact sum: 54 — `vite-doctor` 37, `glosslint` 10, `loadsheet` 3, `fleetrc` 3, `readerly` 1; rounded down) | `gh repo list words-with-agents` (`https://github.com/words-with-agents`) | 2026-12-11 |
| 4 | 7 | Plain-language questions organizing the manual's planned map | `features.md`, `brief.md` | 2026-12-11 |
| 5 | 3 | Atomic starter guides scoped for launch | `features.md`, `brief.md` | 2026-12-11 |

*(Note: 50+ stars is small; do not feature a GitHub star count as social proof on the homepage.)*

## Founder story

*(Draft summary below — entire section pending Maxi's verification and exact words before publishing.)*

- **Why I built it:** Built by Maxi while working daily with AI coding agents across a multi-machine fleet and realizing that the problems making agents fail — repeating rules, losing context, reviewing output inside chat, verifying work outside the model — are not coding problems, yet almost every practical tool and essay was written only for programmers (founder, session 2026-12-10).
- **My own result:** Published 11 non-placeholder MIT packages on npm (9 at `0.1.0` or later) covering agent diagnostics, vocabulary/context checks, CLI output shaping, skill syncing, and multi-machine operations (`vite-doctor`, `loadsheet`, `glosslint`, `readerly`, `fleetrc`, `is-mcp-ok`, `fleetjobs`, `whatfrees`, etc.) across his own daily workflows (`github.com/words-with-agents`, checked 2026-12-11).
- **Background:** Open-source maintainer in the Vue/Vite/Nuxt ecosystem who builds framework diagnostics (`vite-doctor`) and open agent tooling (`github.com/words-with-agents`, checked 2026-12-11).

## Numbers about the problem

*(Use only to ground that the problem is real — never as proof that Words With Agents solves it or that "most mistakes" happen around the model.)*

- **Developers' trust gap:** **46%** of developers actively distrust the accuracy of AI tools vs. **33%** who trust it, even though **84%** use or plan to use AI tools — Stack Overflow 2025 Developer Survey (`https://survey.stackoverflow.co/2025/ai`, checked 2026-12-11). *(Developer population only; non-engineer equivalent survey statistic is missing.)*
- **Broad AI incidents:** Reported AI incidents across society rose from **233** in 2024 to **362** in 2025 — Stanford HAI 2026 AI Index Report, Responsible AI chapter (`https://hai.stanford.edu/ai-index/2026-ai-index-report`, checked 2026-12-11). *(Tracks broad societal AI incidents, not specifically workflow mistakes around the model.)*

## Risk reversal

The manual is planned to be free and open access with no account and no paywall (`product.md`, `brief.md`), and the 12 public tool repositories hold `MIT License` files (`github.com/words-with-agents`). Note: `github.com/words-with-agents/website` is still private pre-launch and must be made public (or labeled separately) before calling the site source open source.

## Logos

None (`pre-launch` — no customer or company logos to show).

## Screenshots and brand assets

| File | What it shows | Claim |
|---|---|---|
| `content/landing/brand/wwa-seal.svg` | Ramon Llull combinatory wheel seal (brand visual asset, ready for Step 9/10) | Visual identity (not a product proof screenshot) |
| `content/landing/brand/wwa-mark.svg` | Compact monochrome Llull wheel mark | Visual identity |

### Screenshots to add before launch (none captured yet — site not built)
- `screenshots/starter-guide-example.png` — one published starter guide showing the plain-language opening, "where vendor tools stop" conditions, and open-tool link (for Claim 5).
- `screenshots/seven-question-map.png` — the live seven-question index with the three published starter guides clickable and verified signed-out (for Claims 2b and 6).

## Missing

- **Claim 5 (starter guides):** Write and publish the three atomic starter guides (`Agent vs. chat: what to hand off, and what not to`, `Checks over reminders`, `Review on the artifact, not in the chat`) before launching `wordswithagents.com`, then capture `starter-guide-example.png`.
- **Claim 2b (public site + repo):** Deploy `wordswithagents.com`, verify signed-out account-free access, and make `github.com/words-with-agents/website` public before launch.
- **Claim 8 (Discord):** Create the Words With Agents Discord server with one thread per starter guide and replace the `TODO` invite link in `brief.md:17`.
- **Claim 3 (non-engineer problem stat):** Find one credible public survey statistic specifically measuring non-engineer AI reliability/review friction if Step 7 or future pages need a number outside developer surveys.
- **Claim 7 (cross-field cases):** Collect 3–5 real worked examples from non-engineering practitioners (sales/CRM, research, finance, legal, ops) via Discord once open, and ask permission to publish anonymized field cases inside the guides.
- **First reader testimonials:** Add a single feedback question at the end of each starter guide with an explicit permission checkbox ("Can we quote you by role on the site?").
