# SEO brief: Words With Agents

**Status: draft** *(confirm with Maxi — provisional for Step 7)*

Based on: `product.md`, `pages/homepage/brief.md`, `research/icp.md`, `competitors.md`, `story.md`, and live keyword/SERP lookups in **OpenSEO (DataForSEO Labs, US `2840`, `en`, Dec 2026)** saved in [seo-candidates.md](research/data/seo-candidates.md) (4 API calls: 28 candidate metrics, 3 research seeds, 11 live SERPs). Missing: non-US markets and unmasked organic domain URLs (DataForSEO returned Google redirect URLs; only publisher names in titles are listed).

## How to use this brief

- **Homepage search stance:** Per `brief.md:18`, the homepage is primarily fed by **social and teammate sharing**, not organic search. After live SERP checks on the main homepage candidates (`ai agents for beginners`, `ai agent guide`, `ai agent best practices`, `ai agent workflow`, `how to use ai agents`), **no viable primary keyword is forced onto the homepage** — never bend the locked Hero H1 (`brief.md:26`) or locked Problem H2 (`brief.md:28`) for search. Route organic search targeting to future starter guides and glossary pages (saved in [seo-candidates.md](research/data/seo-candidates.md)).
- Every question under **Questions** maps to a concrete destination (**Lives on**). Because the homepage intentionally has **no FAQ section** (`brief.md:35`), homepage questions are answered briefly inside Problem, Solution, or the seven-question map; deeper operational questions live on their future starter guides.
- Refresh these numbers in **June 2027** or 30 days after `wordswithagents.com` goes live.

## Keywords: homepage

**Primary:** none (social-first homepage; no viable search term fits the weekly non-engineer ICP without forcing wrong intent)
Why: Live SERPs (OpenSEO / DataForSEO, US, Dec 2026) show `ai agents for beginners` (320/mo, KD 34) targets scratch build-tutorials, `ai agent guide` (40/mo, KD 0) and `ai agent workflow` (480/mo, KD 24) skew toward developers, `working with ai agents` (20/mo, KD 38) has near-zero demand, and `ai agent best practices` (40/mo, KD 25) is small with Anthropic's essay at #2.

## Questions

| Question | Source | Found | Who answers it today | Shape of the winning answer | Lives on |
|---|---|---|---|---|---|
| "What is the difference between an AI agent and a chatbot?" | OpenSEO / DataForSEO (`ai agent vs chatbot` 390/mo, US, Dec 2026) + `features.md` | searched | The Noupe Blog + AI blogs (2 domains masked); AI Overview: yes | Definition + side-by-side comparison | Starter Guide 1 (Question 1) + Homepage map (Question 1) |
| "How do I use AI agents at work?" | OpenSEO / DataForSEO (`how to use ai agents` 590/mo; `how to use ai agents at work` 40/mo, US, Dec 2026) + ICP: Situation | searched | Beginner guide blogs (domains masked); AI Overview: yes | Step-by-step checklist | Homepage (Solution) + Starter Guide 1 |
| "How do I stop an AI agent from making silent mistakes?" | ICP: Pain (#2, #33, #49) | asked | `how to check ai output for errors` SERP returns AI-text detectors; AI Overview: yes | Short how-to pattern | Homepage (Problem / Solution) + Starter Guide 2 (Question 4) |
| "How can I trust an AI agent when my name is on the work?" | ICP: Objections (#50, #57) + Pain (#35, #59) | asked | `human in the loop ai agents` (70/mo, OpenSEO / DataForSEO, US, Dec 2026) answered by Medium + dev blogs (2 domains masked); AI Overview: yes | Boundary list (what stays human vs. delegated) | Homepage (Solution / map Question 1 & 3) + Starter Guide 3 (Question 5) |
| "How do I review an AI agent's output faster than redoing the work myself?" | ICP: Objections (#30) + Pain (#38, #46) | asked | Top 3 of 20 results for `how to review ai agent output` are AI code-review guides; AI Overview: yes | Short workflow pattern + checklist | Homepage (map Question 5) + Starter Guide 3 (Question 5) |
| "Do I need to know how to code to work with AI agents?" | ICP: Objections (#36, #42) | asked | `do i need to code to use ai agents` SERP mostly coding-agent posts + 1 no-code tutorial (Elchemista + 2 masked); AI Overview: yes | Short direct answer | Homepage (Hero / Solution) |
| "Do I have to switch away from Claude or ChatGPT to use this?" | ICP: Objections (#62, `competitors.md`) | asked | Not checked (no direct query row in DataForSEO); AI Overview: not checked | Short direct answer | Homepage (Solution) + every starter guide |
| "How do I share working prompts and context with my team?" | ICP: Pain (#51, #52, #54) | asked | Not checked (no direct query row in DataForSEO); AI Overview: not checked | Short checklist | Homepage (map Question 2 & 6) + future Question 6 guide |

## Gaps

- **No Google Search Console data yet:** `wordswithagents.com` is pre-launch. Connect GSC on launch day and refresh after 30–90 days of real impressions.
- **Developer skew on Guides 2 and 3 SERPs:** Live Google results for `how to review ai agent output`, `human in the loop ai agents`, and `ai agent guardrails` favor software engineers (code review, frameworks, dev policy), while `how to check ai output for errors` returns AI-content detectors. Early organic search is carried by Starter Guide 1 (`ai agent vs chatbot` — 390/mo, KD 15, OpenSEO / DataForSEO, US, Dec 2026) and low-difficulty glossary entries (`ai agent guardrails` — 90/mo, KD 0, OpenSEO / DataForSEO, US, Dec 2026; note KD 0 may mean no data), while high-difficulty terms like `what are ai agents` (6,600/mo, KD 50, OpenSEO / DataForSEO, US, Dec 2026) are long-term only.
- **Masked SERP domains:** DataForSEO returned `google.com/goto?url=...` redirect URLs; inspect exact ranking pages in a browser before drafting each individual guide.
- **US-only directional estimates:** All volumes are US English (`2840`/`en`) 12-month averages.
- **Unchecked objections in SERP:** Two narrow asked objections ("switch away from Claude or ChatGPT", "share working prompts and context with my team") were not run as separate SERP calls to stay well within budget.
