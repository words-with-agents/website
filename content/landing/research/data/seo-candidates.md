# SEO keyword candidates and SERP checks

Collected 2026-12-11 via **OpenSEO (DataForSEO Labs)** on project `Words With Agents` (`wordswithagents.com`, US `locationCode: 2840`, `en`, December 2026). Total calls: 4 (`get_keyword_metrics` 28 candidate keywords — 22 returned rows, 6 empty; `research_keywords` 3 seeds at `resultLimit: 150` adding 10 discovered rows below; and 2 `get_serp_results` batches totaling 11 live queries at `depth: 20`; estimated total DataForSEO spend well under the $3 budget cap — check OpenSEO/DataForSEO dashboard for exact billed cents).

Note: DataForSEO volumes are 12-month US estimates; `"—"` means unavailable from DataForSEO, and `KD = 0` in DataForSEO may indicate insufficient difficulty data rather than literally zero competition. In `get_serp_results`, Google returned masked `google.com/goto?url=...` redirect URLs, so publisher names below come strictly from the returned SERP titles (never guessed).

## 1. Candidate keywords (22 hydrated from `get_keyword_metrics` + 10 discovered from `research_keywords`, US, Dec 2026)

| Keyword | Volume/mo | KD | Intent | Source call | Notes |
| --- | --- | --- | --- | --- | --- |
| `claude artifacts` | 8,100 | 19 | navigational | metrics | Product-feature homonym (NOT review demand — dropped) |
| `what are ai agents` | 6,600 | 50 | informational | research | Future long-term glossary / basics entry (high KD) |
| `generative ai vs agentic ai` | 4,400 | 25 | informational | research | Adjacent to Question 1 / Starter Guide 1 (SERP unchecked) |
| `ai agents for business` | 3,600 | 21 | commercial | metrics | Commercial SaaS-heavy intent |
| `ai agents examples` | 1,600 | 27 | informational | research | Future cross-field examples (SERP unchecked) |
| `human in the loop ai` | 1,000 | 49 | informational | research | Broad parent for Question 5 / Starter Guide 3 |
| `how to use ai agents` | 590 | 65 | informational | metrics | High KD for a new domain |
| `ai agent workflow` | 480 | 24 | informational | metrics | SERP skewed toward dev repos (GitHub Agentic Workflows) |
| `ai agents for marketing` | 480 | 21 | commercial | metrics | Future field example / query |
| `ai agents for sales` | 390 | 28 | commercial | metrics | Future field example / query |
| `ai agent vs chatbot` | 390 | 15 | informational | research | Strongest early organic fit for Starter Guide 1 |
| `ai agents for beginners` | 320 | 34 | informational | metrics | SERP targets "build your first agent from scratch" tutorials (wrong audience) |
| `ai agents for finance` | 210 | 13 | commercial | metrics | Future field example / query |
| `what is human-in-the-loop ai` | 170 | 39 | informational | research | Future glossary / Question 5 variant |
| `agent vs chatbot` | 110 | 27 | informational | metrics | Shorter variant of `ai agent vs chatbot` |
| `claude projects vs skills` | 110 | 0 | commercial | metrics | Future Question 2 context guide (SERP unchecked; KD 0 may mean no data) |
| `ai agent guardrails` | 90 | 0 | navigational | metrics | Future glossary term (SERP is glossary/dev policy; KD 0 may mean no data) |
| `ai agents for research` | 90 | 21 | commercial | metrics | Future field example / query |
| `human in the loop ai agents` | 70 | 22 | informational | metrics | Future Starter Guide 3 candidate (dev-skewed SERP) |
| `what are ai agents and how to use them` | 50 | — | informational | research | Question variant |
| `how to use ai agents at work` | 40 | — | informational | research | Exact non-engineer framing, low volume |
| `ai agent best practices` | 40 | 25 | informational | metrics | Closest manual match, low volume, Anthropic ranks #2 |
| `ai agent guide` | 40 | 0 | informational | metrics | SERP skewed toward Python/dev roadmaps (KD 0 may mean no data) |
| `ai agent vs chatgpt` | 40 | — | informational | metrics | Variant for Starter Guide 1 |
| `what is an ai agent vs chatbot` | 30 | — | informational | research | Question variant for Starter Guide 1 |
| `how to use ai agents in claude` | 30 | — | informational | research | Vendor-bridge question |
| `ai agent verification` | 30 | — | informational | metrics | Variant for Starter Guide 2 |
| `ai agents for legal` | 30 | 19 | commercial | metrics | Future field example / query |
| `ai agent reliability` | 20 | — | commercial | metrics | Variant for Starter Guide 2 |
| `working with ai agents` | 20 | 38 | informational | metrics | Near-zero exact search demand |
| `ai agent context management` | 10 | — | informational | metrics | Future Question 2 guide |
| `ai agent permissions` | 10 | — | transactional | metrics | Future Question 3 guide |

*(6 candidates sent to `get_keyword_metrics` returned no DataForSEO volume row: `ai agents for non technical`, `ai agent mistakes`, `how to check ai output`, `how to delegate to ai`, `ai workflow best practices`, `why do ai agents fail`.)*

## 2. Live Google SERP inspection (11 queries via `get_serp_results`, US desktop, depth 20, Dec 2026)

| Query | AI Overview | PAA present | Top 3 of 20 organic titles (domains masked as `google.com/goto` unless named in title) | Intent / shape takeaway |
| --- | --- | --- | --- | --- |
| `ai agents for beginners` | yes | yes | 1. "Build Your First AI Agent in 15 Minutes (NO CODING)" · 2. "Build Your First AI Agent with This Beginner-Friendly Tutorial" · 3. "How I Would Learn AI Agents From Scratch" | Beginner build-tutorials; does NOT match weekly users in `icp.md` |
| `ai agent guide` | yes | no | 1. "Understanding AI Agents: A Comprehensive Guide" · 2. "How to Build AI Agents: A Step-by-Step Roadmap" (Python, tokenization) · 3. "Where to get started developing AI agents : r/AI_Agents" | Developer roadmap skew; low volume (40/mo) |
| `ai agent best practices` | yes | yes | 1. "One Tech Tip: How to get started with AI agents..." · 2. "Anthropic's Guide to Building Effective AI Agents" · 3. "Guide to The Building Blocks of Successful AI Agents" | Mix of consumer tips and Anthropic engineering guide (#2); low volume (40/mo) |
| `ai agent vs chatbot` | yes | yes | 1. "AI Agent vs AI Chatbot: What's the Difference?" · 2. "AI agent vs chatbot: What's the difference? \| The Noupe Blog" · 3. "AI Agent vs Chatbot: Key Differences Explained" | Definition + comparison table + when to use each |
| `how to use ai agents` | yes | yes | 1. "How AI Agents Work: Complete Beginner's Guide" · 2. "What is an AI agent, and how do you build one?" · 3. "AI Agents for Beginners: Practical Guide to Getting Started" | High KD (65); broad beginner/builder mix |
| `human in the loop ai agents` | yes | yes | 1. "Your AI Agent Doesn't Need a Human in Every Loop" · 2. "I implemented the same AI agent in 3 frameworks..." · 3. "Building Agentic Solutions with Human-in-the-Loop - Medium" | Opinionated article + dev framework patterns (developer skew) |
| `ai agent guardrails` | yes | yes | 1. "Agent guardrails: AI Glossary Definition - Franklin AI" · 2. "AI Guardrails: Real-Time Policy for LLMs and Agents" · 3. "What are AI guardrails? - Agents for Devs" | Glossary definition + developer policy list (fits Glossary, not Guide 2) |
| `ai agent workflow` | yes | yes | 1. "Automate repository tasks with GitHub Agentic Workflows" · 2. "AI Agents & Agentic Workflows" · 3. "How would you build an AI agent workflow that delivers..." | Skewed toward software engineering / GitHub workflows |
| `how to check ai output for errors` | yes | yes | 1. "AI Checker How to Detect AI-Generated Content" · 2. "How to Check if Text Was Written by AI: Complete Guide" · 3. "Your step-by-step guide to accurate AI detector" | **Wrong intent** — Google interprets this as AI-content detection |
| `do i need to code to use ai agents` | yes | yes | 1. "Coding With AI Agents Without Losing Your Mind - Elchemista" · 2. "I was wrong about AI coding agents" · 3. "Creating AI Agents Without Coding: A Complete Beginner's..." | SERP conflates "code" with coding agents; only #3 answers no-code |
| `how to review ai agent output` | yes | no | 1. "Transforming Code Reviews with AI Agents" · 2. "How to Review and Test AI-Generated Code Before You..." · 3. "How to Perform Accurate Reviews with AI Assistance" (Java, Golang, React) | Top 3 of 20 results are AI code-review guides (developer skew) |

## 3. Future page keyword targets (for later guide and glossary pages — not yet created)

All metrics below are US English 12-month averages from OpenSEO / DataForSEO, Dec 2026:

- **Future Starter Guide 1 (Question 1 — `Agent vs. chat: what to hand off, and what not to`):** `ai agent vs chatbot` (390/mo, KD 15, informational) — strongest early organic fit. Adjacent unchecked candidate: `generative ai vs agentic ai` (4,400/mo, KD 25, informational — SERP unchecked).
- **Future Starter Guide 2 (Question 4 — `Checks over reminders`):** No clean non-developer search term found yet (`ai agent verification` 30/mo, `ai agent reliability` 20/mo; `how to check ai output for errors` returns AI detectors). Plan for social/internal-link entry first.
- **Future Starter Guide 3 (Question 5 — `Review on the artifact, not in the chat`):** `human in the loop ai agents` (70/mo, KD 22, informational; parent `human in the loop ai` 1,000/mo, KD 49). Note developer skew on both `human in the loop ai agents` and `how to review ai agent output`.
- **Future Question 2 (Context) candidate (unchecked):** `claude projects vs skills` (110/mo, KD 0 — may mean no difficulty data; SERP unchecked).
- **Future Glossary terms:** `ai agent guardrails` (90/mo, KD 0 — may mean no data; early glossary target), `what is human-in-the-loop ai` (170/mo, KD 39), and long-term `what are ai agents` (6,600/mo, KD 50 — too competitive for early organic traffic).
