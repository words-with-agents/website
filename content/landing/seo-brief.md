# SEO brief: Words With Agents

Based on: `product.md`, `features.md`, `pages/homepage/brief.md`, `research/icp.md` (108 public quotes), `competitors.md`, `story.md`, `proof/proof.md`. Free data only: Google autocomplete (suggest endpoint, US, English), read 2026-12-04, about 55 queries. No keyword tool is connected (no Ahrefs, DataForSEO or Semrush), so every volume and difficulty says "no data", every AI Overview and "who answers today" says "not checked", and autocomplete only tells us a phrase is typed, not how often. No existing keyword file or Search Console export in the repo. No site, no domain and no live page yet, so no Search Console either. Country: US, because no file names a market.

Does search feed this page? Not at launch. The brief says the traffic is social and content, problem-aware, and gives no search numbers, so by the skill's rule this page would skip this step. This brief is kept anyway, as a light version, for two reasons: the homepage of an org still needs a title and description target, and the same terms feed the GitHub profile README. Treat it as a floor, not a plan to win traffic. Do not bend the headline for any term below.

## How to use this brief

- The **primary keyword** goes in the title tag and the meta description. On the page it goes in once, where a developer would say it. It never bends the headline. There is no URL slug to use: this is the homepage (root path), and the domain is not chosen.
- Title tag: at most 60 characters. Meta description: at most 155 characters. Put the primary keyword and the org name in the title, primary keyword near the start of the title. The writer in step 7 writes both; none is drafted here.
- Must-include terms, once each, where they read naturally: `CLAUDE.md`, `AGENTS.md`, "coding agent" (or "agents"), "rules", plus one of Claude Code, Codex or Cursor. Nuxt belongs on the page only in the part about framework mistakes.
- Every question under **Questions** gets a plain answer on the page: the FAQ, or a sentence or two in the section that covers it. A question never gets a section of its own.
- A synonym of the primary keyword ("ignores", "skips", "doesn't follow", "rules file") goes on the page once, often in an FAQ answer.
- Do not use "agent experience" as a target. It is in the GitHub tagline, but Google only shows call-centre job searches for it (see Gaps).
- Refresh the numbers June 2027, or when the page goes live.

## Keywords: homepage

**Primary:** claude.md ignored (also typed "claude md ignored") — no data (volume, difficulty); intent: informational, problem-aware
Why: it is the pain of the largest segment (31 of 108 quotes, e.g. #60 "it will still ignore it. No matter how good and clear your Claude.md file"), autocomplete returns it as typed, and it fits the first-screen problem without naming a tool. Intent is a person looking for help, not a buyer, which matches problem-aware social visitors.

**Secondary targets** (title or meta description only if they fit; otherwise body or FAQ):

| Term | Where from | Found | Use |
|---|---|---|---|
| AGENTS.md | autocomplete: "agents.md file", "agents.md vs claude.md", "agents.md best practices", "agents.md template" | searched | Body and meta description. The term is big and likely owned by the spec site and big docs: never a title target for a new domain (assumption, not checked). |
| agents.md vs claude.md | autocomplete (10 variants) | searched | One FAQ answer about which file to keep. |
| claude code ignores agents.md / codex ignores agents md | autocomplete | searched | Synonym for the primary; one FAQ answer. |
| cursor rules ignored | autocomplete: "cursor rules not working", "cursor ignoring cursorrules" | searched | One mention next to Cursor. |
| claude code hooks | autocomplete (10 variants, incl. "vs skills", "examples") | searched | FAQ: why a check beats text, and how it relates to hooks. |
| claude md too long / too large | autocomplete | searched | FAQ on a short rules file (objection #83). |
| claude code reduce token usage / context window full | autocomplete | searched | FAQ or body on context cost. |
| nuxt agents.md, nuxt agent skills, nuxt mcp, nuxt llms.txt, nuxt claude code | autocomplete | searched | The Nuxt paragraph only. |
| how to make claude follow rules | autocomplete | searched | FAQ question wording. |

**Brand and tool names** (people who already know us; they need to find us, not be taught):

| Term | What Google shows | Note |
|---|---|---|
| Words With Agents | autocomplete: word-game and "words that rhyme with agents" | Name collision. Always pair the org name with "GitHub" or "open source" in the description. No claim that we will rank for the bare name. |
| vite-doctor | "vite doctor" returns Spanish-language doctor clinics; "nuxt doctor" returns nothing relevant | Write with the hyphen or as `vite-doctor`; `pnpm dlx vite-doctor .` is the unambiguous form. |
| glosslint | no suggestions | Brand only; no search demand signal. |
| loadsheet | aviation load sheets | Collision; always add "agent" context. |
| readerly | not looked up | Skipped: the README and private-repo status are unresolved (see features.md Limits). |

Avoid as targets: "agent experience" (jobs), "words with agents" alone (games), "loadsheet" alone (aviation), "vite doctor" alone (clinics).

## Questions

All "Found" values: searched = shows in Google autocomplete; asked = from the research only. "Who answers it today" is not checked for all rows (no SERP tool). I did not run result pages, so winning shapes are unknown; the Shape column says what the question needs, from the question's form.

| Question | Source | Found | Who answers it today | Shape of the winning answer |
|---|---|---|---|---|
| "Why does Claude ignore my CLAUDE.md?" | ICP: Pain (31 of 108); autocomplete "why does claude ignore claude md" | searched | not checked; AI Overview: not checked | Short definition plus the cause: a rules file is context, not a check |
| "Does Claude Code or Codex ignore AGENTS.md?" | autocomplete "does claude code ignore agents md", "codex ignores agents md" | searched | not checked | Plain yes/no plus one sentence |
| "Should I use AGENTS.md or CLAUDE.md?" | autocomplete "agents.md vs claude.md" | searched | not checked | Comparison in two sentences |
| "How do I make my agent follow my rules?" | autocomplete "how to make claude follow rules"; ICP: How they decide | searched | not checked | Short how-to: move the rule that keeps breaking into a check |
| "Is a short, 30-line rules file enough?" | ICP: Objections (#83, #80, #101); autocomplete "claude md too long" | searched | not checked | Direct answer with the limit: small files still get skipped (#62) |
| "Why do agents get Nuxt and Vue APIs wrong, and do llms.txt or the docs MCP fix it?" | ICP: Objections (#32, #33, #34); autocomplete "nuxt llms.txt", "nuxt mcp" | searched | not checked | Short answer plus what a check catches that docs don't |
| "My hook was ignored. Can an agent skip a check?" | ICP: Objections (#77, #82) | asked (hooks are searched: "claude code hooks vs skills") | not checked | One sentence: a failing check in CI is not the agent's to skip (needs proof: which tools run in CI) |
| "Won't hard blocks leave my agent stuck?" | ICP: Objections (#78) | asked | not checked | Which checks warn and which fail. ICP marks this open: answer only what proof.md supports |
| "I already have git hooks. Why add this?" | ICP: Objections (#79) | asked | not checked | One sentence: the tools run in hooks or CI, not a new place (assumption in ICP) |
| "Do lint rules for agents make too much noise?" | ICP: Objections (#84) | asked | not checked | Needs false-positive numbers we do not have; answer only if the proof supports it, else cut |
| "Why not write my own check?" | ICP: Objections (18 of 108 did) | asked | not checked | Short answer; ICP marks this open |
| "How do I cut the context my rules, tools and MCP servers use?" | ICP: Pain (13 of 108); autocomplete "claude code reduce token usage", "claude code context window full" | searched | not checked | Short list; ties to loadsheet |
| "Will the rule still hold after the session compacts, or on another agent?" | ICP: Critical Event (#4, #104, #56) | asked | not checked | Direct answer: a check lives in the project, not the chat |
| "Does it work with Claude Code, Codex and Cursor?" | ICP: Decision, #4 criterion; competitors.md: What everyone already claims | asked | not checked | Plain list of what each tool supports today; state limits |
| "Is it free, and do I need an account?" | `product.md` Offer | asked | not checked | Price and terms in one sentence |
| "Who is Words With Agents?" | brief.md: who we are | asked | not checked | One plain sentence, in the org's voice |

Rows with competitor comparisons were cut, per the skill. All eight objections in `research/icp.md` appear above. Where the ICP marks an objection as open, step 7 must not invent an answer.

## Gaps

- No keyword tool: all volumes, difficulty, AI Overview and "who answers today" cells are blank on purpose. To fill them: DataForSEO (about one cent a lookup, $50 minimum) or Ahrefs ($129 a month). A run of 15 to 25 lookups costs well under a few dollars on DataForSEO. Not needed for launch.
- No Search Console and no domain: nothing can rank until a site exists. When the page is live, export 3 months of queries to `content/landing/research/data/` and rerun this step.
- "claude.md ignored" is only a typed phrase, not a confirmed volume. A couple of variants ("claude code ignores claude md") returned off-topic autocompletes (Google may be filtering them), so the term may be small.
- Only US English was checked.

## Decisions taken without Maxi

- Full brief, not "search does not feed this page". Reason: Maxi asked for a title, meta targets and search terms regardless; the brief stays honest that social is the main source.
- Primary keyword "claude.md ignored". Reason: matches the biggest pain and the page's first screen; a tool-name or "agent experience" target would not fit the story or the data.
- No volumes invented; "no data" everywhere. Reason: skill rule. Free sources only, no paid tool bought, no sign-ups.
- Cut questions that compare with other tools; kept all ICP objections, including open ones, with a warning not to answer beyond proof.
- Country US, because no file names one.
- "Status: draft" removed without waiting for a read. Reason: Maxi asked to run through; the skill's default would be a read first.
- Did not use "agent experience", "vite doctor" or "loadsheet" alone as targets because of name collisions seen in autocomplete.

## Open for Maxi

- Domain: not bought yet. Recommendation: pick it before the page goes live, so the title tag and canonical URL can be set; do not buy anything now.
- Search Console: add it to the domain once it exists. Recommendation: verify with a DNS record on day one, then rerun this step after 3 months of data.
- Keyword tool: say if you want volumes. Recommendation: skip for launch; use DataForSEO once the page has been live for a few weeks.
- Org name in search: "Words With Agents" collides with word games. Recommendation: keep the name; pair it with "open source" and "GitHub" in the description.
