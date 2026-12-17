# Competitor brief: Words With Agents

Based on: direct reads of 5 free learning/reference alternatives on 2026-12-11, 22 reader quotes (`R1`–`R22`) in [competitor-reviews.md](research/data/competitor-reviews.md), and 62 user quotes (`#1`–`#62`) in [public-quotes.md](research/data/public-quotes.md). Direct Reddit JSON endpoints returned HTTP 403 (Reddit quotes came via Redlib without comment timestamps). Note: zero of the 5 named publications were spontaneously cited inside `public-quotes.md` — in `icp.md`, the real day-to-day alternatives are **doing it themselves** and **doing nothing**, while the 5 publications below are the closest free references a reader finds.

## The alternatives

| Alternative | Type | What customers / readers say about it |
|---|---|---|
| Claude Academy (Anthropic) | Free vendor course platform | Praised as well-structured and beginner-friendly (R1, R2); readers note slow pacing, dated spots, or familiarity for daily Claude users (R3–R5). |
| OpenAI Academy | Free vendor course platform | Enjoyed by beginners for its exercises (R7), though learners note passing assessments with AI without consolidating habits (R8) and dismiss certificates alone (R9). |
| Anthropic — *Building Effective Agents* | Free engineering essay | Praised by developers as level-headed and clarifying (R10–R12); engineers still argue over the workflow-vs-agent boundary and cross-vendor tradeoffs (R13, R14). |
| OpenAI — *A Practical Guide to Building Agents* | Free 34-page PDF guide | Seen as a decent intro to OpenAI's Agents SDK (R16, R17); critiqued as too generic in its agent definition and thin on deployment challenges (R18, R19). |
| Ethan Mollick — *One Useful Thing* | Free Substack newsletter | Sent to colleagues to get oriented on AI (R20); criticized for "commission the outcome" framing when small choices break (R21) and AGI hype phrasing (R22). |
| Doing it themselves | Old chats, prompt scratchpads, trial-and-error | Context degrades in old chats, prompts fail for teammates, and silent errors surface late (ICP: #16, #29, #51, #54, #55, #62). |
| Doing nothing | Basic chat only, or turning agents off | Workflows get abandoned after early errors or stay stuck in read-only mode due to personal liability (ICP: #24, #35, #45, #57). |

---

## Claude Academy (Anthropic Academy)

Based on: `https://academy.claude.com/` and `https://anthropic.skilljar.com/ai-fluency-framework-foundations` (read 2026-12-11), plus 6 reader quotes in `competitor-reviews.md` (`R1`–`R6`).

- **Promise:** "What do you want to learn?" Meta description: "Free AI education from Anthropic. Learn how AI works, how to use it with intention, and how to get more from Claude, organized around the problems you actually face." Aimed at everyday Claude users, educators, students, and developers. Main claim: audience / outcome (free AI education organized around problems).
- **Offer:** Free self-paced courses with optional completion certificates; browsing requires no payment, login tracks progress (verified on `academy.claude.com` and `r/ClaudeAI/1u3zl82`, 2026-12-11). Catch: structured as multi-module courses centered on Claude.
- **Proof:** Anthropic brand authority and the AI Fluency: Framework & Foundations course (`https://anthropic.skilljar.com/ai-fluency-framework-foundations`, 2026-12-11).
- **Customers love:** Unusual polish for free training and beginner-friendly structure (2 quotes: R1, R2).
- **Customers hate:** Slow-paced for experienced users, familiar if you already use Claude daily, and dated in places as APIs/features change (3 quotes: R3, R4, R5).
- **Why they switch away:** No direct switch quotes; 1 practitioner noted preferring learning by doing on open models to keep costs down (R6).
- **Their real strength:** Free, well-crafted beginner courses on AI Fluency and Claude fundamentals with zero paywall. Do not claim WWA is the first free non-technical AI curriculum.

> "As as addon to the original post, I have worked as a training developer and trainer, and IMO their content is actually quite well done, kind of unusual for free-tier training." (Stated role: training developer and trainer, `r/ClaudeAI`, date not shown, R1)

> "If you already use Claude every day, most of it will feel familiar, so I would not pay much just for the certificate." (Inferred role: daily Claude user, `r/ClaudeAI`, date not shown, R5)

---

## OpenAI Academy

Based on: `https://academy.openai.com/` and `https://openai.com/academy/` (read 2026-12-11), plus 3 reader quotes in `competitor-reviews.md` (`R7`–`R9`).

- **Promise:** "OpenAI Academy." Meta description: "Unlock the new opportunities of the AI era by equipping yourself with the knowledge and skills to harness artificial intelligence effectively." Aimed at beginners, office workers, educators, and everyday ChatGPT users. Main claim: outcome ("harness artificial intelligence effectively").
- **Offer:** Free courses (including AI Foundations and Applied AI Foundations, named in R7) with assessments and completion certificates; requires signing in with an account to track progress (verified on `academy.openai.com` / `openai.com/academy/`, 2026-12-11). Catch: sequential course format tied to OpenAI's ecosystem.
- **Proof:** OpenAI brand authority and course assessments/certificates.
- **Customers love:** Enjoyable beginner lessons and practical exercises (1 quote: R7).
- **Customers hate:** Learners can pass assessments using AI without consolidating habits (1 quote: R8); practitioners note certificates alone carry little weight (1 quote: R9).
- **Why they switch away:** No switch quotes found.
- **Their real strength:** Free, approachable, sequential coursework for beginners getting started with ChatGPT.

> "During my ChatGPT subscription month, I've completed OpenAI Academy's AI Foundations and Applied AI Foundations courses. I enjoyed the lessons and was pleasantly surprised by the exercises." (Stated role: retail cleaning worker studying IT, `r/ChatGPT`, date not shown, R7)

> "Enjoyed OpenAI's courses, but relied on AI to pass the assessments—how should I consolidate the learning?" (Stated role: retail cleaning worker studying IT, `r/ChatGPT`, date not shown, R8)

---

## Anthropic — *Building Effective Agents*

Based on: `https://www.anthropic.com/engineering/building-effective-agents` (read 2026-12-11) and 6 reader quotes in `competitor-reviews.md` (`R10`–`R15`).

- **Promise:** "Building effective agents." Meta description: "Practical guidance from Anthropic on building reliable AI agents, from simple composable patterns to fully autonomous systems." Aimed at software engineers building on LLM APIs. Main claim: method / outcome.
- **Offer:** Free public web essay; no account, no paywall. Catch: written at code/API architecture depth (assumes developers calling LLM APIs directly).
- **Proof:** Anthropic's internal engineering lessons from working with production teams building LLM agents, plus architecture diagrams.
- **Customers love:** Level-headed, anti-hype taxonomy and clear definitions reminding engineers to keep systems simple (3 quotes: R10, R11, R12).
- **Customers hate:** Blurred workflow-vs-agent boundary in edge cases (1 quote: R14) and downplaying frameworks for cross-vendor model switching (1 quote: R13). *(Note: R15 neutrally summarizes the essay's own "single LLM calls are usually enough" advice.)*
- **Why they switch away:** Engineers still adopt cross-vendor frameworks to test multiple models (1 quote: R13).
- **Their real strength:** Authoritative, concise engineering taxonomy for developers designing LLM pipelines in code. Do not try to out-engineer this essay for API developers.

> "I find that Anthropic has a good, clarifying set of definitions with examples" (Inferred role: software developer, Hacker News, 2025-01-01, R11)

> "I do disagree with one statement in the building effective AI agents article - building your initial system without a framework sounds nice as an educational endeavor but the first benefit you get from a good framework is the easy ability to try out different (and cross-vendor) LLMs" (Inferred role: AI engineer, Hacker News, 2025-06-17, R13)

---

## OpenAI — *A Practical Guide to Building Agents*

Based on: `https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf` (34-page PDF; overview verified 2026-12-11) and 4 reader quotes in `competitor-reviews.md` (`R16`–`R19`).

- **Promise:** "A practical guide to building agents." Opening scope: "This guide is designed for product and engineering teams..." Aimed at product and engineering teams building custom agents with OpenAI's Agents SDK and Responses API (R16). Main claim: audience + method.
- **Offer:** Free 34-page PDF download; no paywall. Catch: examples and SDK references center on OpenAI's Agents SDK and Responses API (R16).
- **Proof:** OpenAI deployment lessons, worked Agents SDK code examples, and guardrails/human-intervention sections ("Plan for human intervention").
- **Customers love:** Step-by-step intro to building agents with OpenAI's Agents SDK and Responses API from a lab that builds them (2 quotes: R16, R17).
- **Customers hate:** Overly generic agent definition (1 quote: R18) and light coverage of real deployment challenges (1 quote: R19).
- **Why they switch away:** No switch quotes found.
- **Their real strength:** Structured 34-page introduction for product/engineering teams building on OpenAI's SDK, including explicit guardrails and human-intervention guidance.

> "A fully decent overview of the basics. I was looking forward to read about deployment challenges but there was not much about that." (Inferred role: AI builder, `r/AI_Agents`, date not shown, R19)

> "I think their definition of agent is a bit too generic: 'Agents are systems that independently accomplish tasks on your behalf'." (Inferred role: AI practitioner, `r/AI_Agents`, date not shown, R18)

---

## Ethan Mollick — *One Useful Thing*

Based on: `https://www.oneusefulthing.org/about` (read 2026-12-11) and 3 reader quotes in `competitor-reviews.md` (`R20`–`R22`).

- **Promise:** "One Useful Thing." Description on `/about`: "Trying to understand the implications of AI for work, education, and life. By Prof. Ethan Mollick." Aimed at non-technical professionals, educators, and executives. Main claim: topic / authority.
- **Offer:** Free Substack newsletter (optional email signup). No software or open tools.
- **Proof:** Academic authority (Wharton professor) and readership noted on `/about` ("hundreds of thousands of subscribers", read 2026-12-11).
- **Customers love:** Clear orientation for non-technical readers to share with colleagues (1 quote: R20).
- **Customers hate:** "Commission the outcome" framing glosses over what happens when small hidden choices go wrong (1 quote: R21); hype/AGI phrasing irritates skeptical practitioners (1 quote: R22).
- **Why they switch away:** No switch quotes found.
- **Their real strength:** Trusted, readable non-technical essays for orienting newcomers to new model capabilities. Do not compete as an AI news or commentary newsletter.

> "It helped me get up to speed with gen AI as a graduate school professor and now his posts are the most useful ones I sent to others to help them get oriented." (Stated role: graduate school professor, Hacker News, 2025-01-06, R20)

> "Yeah...except when things inevitably go wrong (and they always go wrong), 99% of the time it can be traced down to one of those 'small' choices." (Inferred role: software developer, Hacker News, 2026-12-01, R21)

---

## Doing it themselves

- **What they do:** Digging back through old chats, keeping raw prompt scratchpads with placeholders, jumping across scattered tools ("15 tabs"), and learning boundaries by trial and error (ICP: #16, #29, #54, #55, #62).
- **What it costs:**
  - Concrete cash/credibility incidents before discovering guardrails: "$133 in 21 unwanted calls" before adding a hard cap (#16); two weeks skimming a research digest before a colleague asked for a paper that did not exist (#29); rework costs when handing unverified AI reports to a professional (#59).
  - Context decay and broken team handoffs: old chats degrade output quality (#55), and teammates running a saved prompt without bundled context conclude it does not work (#51, #52, #54).
  - No verified hours-per-week average exists in the research yet `(evidence gap — do not invent a time number)`.
- **Why they stick with it:** Zero setup friction inside Claude or ChatGPT, and no obvious plain-language lookup manual to open when a workflow breaks (#42, #43, #62).

## Doing nothing

- **What it costs:** Recurring multi-step work stays manual ("like I still had to do it all myself in the end", #62), triage agents get shut down ("so the whole agent died", #24), and organizations keep AI restricted to read-only summaries or simple email rephrasing (#45, #57).
- **Why they don't change:** Personal liability ("If my name is on it ... then it's my responsibility", #35; "But Claude said so isn't getting anyone out of that", #50) and distrust of complex outputs that quietly bend figures (#57).

## What everyone already claims

- **Free AI education / guides** (Claude Academy, OpenAI Academy, Anthropic *Building Effective Agents*, OpenAI *Practical Guide*, *One Useful Thing*) — table stakes; never lead with "free" alone.
- **"Practical" / "problem-organized" guidance** (Claude Academy literally says *"organized around the problems you actually face"*; Anthropic & OpenAI both say *"practical"*).
- **Delegation, evaluation, and human-in-the-loop concepts** (Claude Academy's AI Fluency covers Delegation & Discernment; OpenAI's PDF has a "Plan for human intervention" section; OpenAI Academy covers applied workflows). Do NOT claim competitors ignore human oversight!

## Gaps

| Gap | Evidence | Does Words With Agents close it? |
|---|---|---|
| **Short, lookup-first operational manual for active users (not a beginner course, API paper, or chronological newsletter)** | 5 of 5 publications (homepages, 2026-12-11) + reader reviews R4, R5 (daily Claude users find vendor academies slow-paced or familiar) and R8 (OpenAI Academy learner relied on AI to pass assessments without consolidating habits); Anthropic/OpenAI guides target API developers; *One Useful Thing* is a chronological newsletter. | **Planned** — question-indexed short lookup guides (Question 1 through Question 7), starting with 3 atomic starter guides at launch, readable in minutes with no account or course sequence. |
| **Plain-language operational habits paired with inspectable MIT open-source tools where written rules stop working** | 3 of 5 publications center on one vendor's product/SDK (Claude Academy, OpenAI Academy, OpenAI PDF — homepages & R16), Anthropic's essay focuses on developer API patterns without open tools (R13), and *One Useful Thing* ships prose only. | **Partially live / planned** — 12 non-placeholder public MIT tool repos on GitHub (11 published on npm, checked 2026-12-11); starter guides and guide-to-tool links are planned for launch. |
| **Translating external checks and fast output inspection from builder practice into plain language** | ICP gap: 14/34 builders (41%) rely on external checks vs. 2/26 active non-tech users (8%) (`findings.md`); competitor review evidence is thin (R19 thin deployment challenges; R21 critique of "commission the outcome"). | **Planned** — Starter guides on Question 4 (`Checks over reminders`) and Question 5 (`Review on the artifact, not in the chat`). |

## The sentence

Three candidates tested against the sameness test (all phrased in launch/planned tense because the three starter guides are not yet published, and none leads with vendor lock-in per `findings.md`):

1. **Candidate 1 (provisionally selected for Steps 4–7; confirm with Maxi):**
   > Words With Agents will be better than **piecing agent habits together from scattered threads and trial-and-error** because it gives active users a short, lookup-first manual — launching with three starter guides on handoffs, outside checks, and fast review on a seven-question map, with no course sequence or account — and links to inspectable MIT open-source tools only where written rules stop working.
   - *Sameness test:* Passes (1) nobody else can say it verbatim: Claude/OpenAI Academies are sequential beginner courses requiring accounts for progress/certificates; Anthropic/OpenAI engineering docs are developer API papers; Mollick is a chronological newsletter with no open tools; (2) provable at launch via the 3 published starter guides, signed-out site check, and 12 public MIT tool repos (11 on npm); (3) substance (lookup format for active users + outside checks + open tools); (4) gives up beginner courses, certificates, AI news commentary, and developer API tutorials; (5) plain language.
2. **Candidate 2:**
   > Words With Agents will be better than **staying in basic chat out of fear of silent mistakes** because each starter guide gives a concrete boundary — what to hand off, how to check outside the model, and how to inspect outputs fast — that works inside Claude or ChatGPT.
   - *Sameness test:* Fails test 1 partially — Claude Academy's AI Fluency and OpenAI Academy's Applied AI Foundations also promise boundaries and review habits inside Claude/ChatGPT.
3. **Candidate 3:**
   > Words With Agents will be better than **beginner AI academies and developer agent docs** because it gives active non-engineers and the teammates who support them a short lookup manual instead of a multi-hour course or an API spec, backed by open-source tools you can inspect.
   - *Sameness test:* Passes tests 1, 3, 4, 5; weaker than Candidate 1 on the alternative ("doing it themselves" is the real default in `icp.md`, whereas zero ICP quotes named vendor academies).

**Selected (provisional for Steps 4–7; presented as a decision poll in Drop for Maxi's sign-off):** Candidate 1.
- **Sameness test:** Passed (all 5 checks, conditioned on shipping the 3 starter guides before launch).
- **Proof needed (for Step 4):** (1) Verify the live open-source tools, MIT `LICENSE` files, and npm packages under `github.com/words-with-agents`; (2) flag the 3 starter guides, public website repo, and Discord server honestly as `missing` / launch-gated until published; (3) verify problem statistics from credible public sources.

## Sources

- `https://academy.claude.com/` — read 2026-12-11
- `https://anthropic.skilljar.com/ai-fluency-framework-foundations` — verified 2026-12-11
- `https://academy.openai.com/` and `https://openai.com/academy/` — read 2026-12-11
- `https://www.anthropic.com/engineering/building-effective-agents` — read 2026-12-11
- `https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf` (34 pages; overview verified 2026-12-11)
- `https://www.oneusefulthing.org/about` — read 2026-12-11
- [competitor-reviews.md](research/data/competitor-reviews.md) — 22 reader quotes (`R1`–`R22`) collected 2026-12-11
- [public-quotes.md](research/data/public-quotes.md) & [icp.md](research/icp.md) — 62 user quotes (`#1`–`#62`) collected 2026-12-11
