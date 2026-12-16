# Competitor reviews and reader reactions

Collected 2026-12-11 for Step 3 (`lp-competitors`) of Words With Agents. Quotes are numbered **`R1`–`R22`** so they never collide with `#1`–`#62` in [public-quotes.md](public-quotes.md), and zero quotes duplicate `public-quotes.md`. All Hacker News quotes carry exact dates and permalinks; Reddit quotes via Redlib carry thread URLs and `date not shown` (direct Reddit JSON returns HTTP 403).

## Search queries run (2026-12-11)

- **Hacker News (Algolia comment search):** `"Anthropic Academy"`, `"Claude Academy"`, `"OpenAI Academy"`, `"AI Fluency Anthropic"`, `Practical Guide to Building Agents OpenAI`, `One Useful Thing Ethan Mollick`, `"Ethan Mollick"`, `Building Effective Agents Anthropic` (plus thread `story_42470541`).
- **Reddit (via Redlib):** `"Anthropic Academy" OR "AI Fluency" course`, `"OpenAI Academy" course`, `"Claude Academy" course`, `"Building Effective Agents" Anthropic`, `"Practical Guide to Building Agents" OpenAI`, `"One Useful Thing" Mollick`.

---

## Claude Academy (Anthropic Academy)

### Love
- **R1.** "As as addon to the original post, I have worked as a training developer and trainer, and IMO their content is actually quite well done, kind of unusual for free-tier training."
  - Role/source: Stated role: training developer and trainer, `r/ClaudeAI` (`date not shown`) — https://www.reddit.com/r/ClaudeAI/comments/1u3zl82
- **R2.** "I enjoyed them a lot. I think courses are well structured and provide some really useful information. And it's definitely beginner friendly - even there is something you don't understand, the possibility of asking Claude about the unclear part is integrated. Also they give you a certificate at the end, I think it's nice to have."
  - Role/source: Inferred role: beginner Claude user, `r/ClaudeAI` (`date not shown`) — https://www.reddit.com/r/ClaudeAI/comments/1xnmucr

### Hate / Limitations
- **R3.** "For those interested, it's definitely worth going through but it's a bit dated in places. For example, the lessons were built before you could specify output types (e.g., json) and get structured outputs so it has the old way of pre-filling assistant messages with '''json which is hit or miss, or may not even work with the current api."
  - Role/source: Inferred role: Claude developer/user, `r/ClaudeAI` (`date not shown`) — https://www.reddit.com/r/ClaudeAI/comments/1u3zl82
- **R4.** "It is a good course. It goes into a lot of details on how to use the API and MCP to get the most out of what you are doing. It's a bit slow paced for me but it gets down to the nuts and bolts quickly"
  - Role/source: Inferred role: Claude user, `r/ClaudeAI` (`date not shown`) — https://www.reddit.com/r/ClaudeAI/comments/1xnmucr
- **R5.** "its free or cheap and you are new, its a decent overview. If you already use Claude every day, most of it will feel familiar, so I would not pay much just for the certificate."
  - Role/source: Inferred role: daily Claude user, `r/ClaudeAI` (`date not shown`) — https://www.reddit.com/r/ClaudeAI/comments/1xnmucr

### Neutral / Cost-driven alternative
- **R6.** "Claude academy has some courses for free and couple certifications too. Otherwise, I found the best way for me to learn is by doing. So I just use oss models through ollama as part of my workflow to keep costs in check."
  - Role/source: Inferred role: self-directed practitioner, Hacker News (`2026-05-10`) — https://news.ycombinator.com/item?id=48086188

---

## OpenAI Academy

### Love
- **R7.** "I work in retail cleaning and am studying to move into IT. During my ChatGPT subscription month, I've completed OpenAI Academy's AI Foundations and Applied AI Foundations courses. I enjoyed the lessons and was pleasantly surprised by the exercises."
  - Role/source: Stated role: retail cleaning worker studying IT, `r/ChatGPT` (`date not shown`) — https://www.reddit.com/r/ChatGPT/comments/1x1vc8z

### Hate / Limitations
- **R8.** "Enjoyed OpenAI's courses, but relied on AI to pass the assessments—how should I consolidate the learning?"
  - Role/source: Stated role: retail cleaning worker studying IT (post title), `r/ChatGPT` (`date not shown`) — https://www.reddit.com/r/ChatGPT/comments/1x1vc8z
- **R9.** "Certifications don't mean much, focus on the learning itself. Showcase it through projects, or better yet contributing to the community with open source or writeups."
  - Role/source: Inferred role: ML/AI practitioner (commenting on free Google/Microsoft/OpenAI certifications), `r/learnmachinelearning` (`date not shown`) — https://www.reddit.com/r/learnmachinelearning/comments/1rybbnp

*(Thin review volume: 3 quotes total across Reddit; HN search for `"OpenAI Academy"` returned 0 direct review comments.)*

---

## Anthropic — Building Effective Agents

### Love
- **R10.** "A few weeks ago, Anthropic published what seemed to me to be a level-headed discussion of agents: https://www.anthropic.com/research/building-effective-agents"
  - Role/source: Inferred role: technical reader, Hacker News (`2025-01-14`) — https://news.ycombinator.com/item?id=42693381
- **R11.** "I find that Anthropic has a good, clarifying set of definitions with examples: https://www.anthropic.com/research/building-effective-agents"
  - Role/source: Inferred role: software developer, Hacker News (`2025-01-01`) — https://news.ycombinator.com/item?id=42562935
- **R12.** "I really enjoyed this prescriptive article. Basic algorithm stuff. Parallelize. Document. Test. It reminds you to try and keep things as simple as possible, always."
  - Role/source: Inferred role: developer, `r/ClaudeAI` (`date not shown`) — https://www.reddit.com/r/ClaudeAI/comments/1hiww4y

### Hate / Limitations
- **R13.** "I do disagree with one statement in the building effective AI agents article - building your initial system without a framework sounds nice as an educational endeavor but the first benefit you get from a good framework is the easy ability to try out different (and cross-vendor) LLMs"
  - Role/source: Inferred role: AI engineer, Hacker News (`2025-06-17`) — https://news.ycombinator.com/item?id=44303599
- **R14.** "The agent/workflow distinction has become one of the most confusing topics in AI engineering, since the 'Building Effective Agents' blog from Anthropic [...] The problem is the line is incredibly blurry. [...] even technical folks disagree on edge cases"
  - Role/source: Stated role: speaker / AI engineer, Hacker News (`2025-06-13`) — https://news.ycombinator.com/item?id=44266818

### Neutral takeaway
- **R15.** "When reading anthropics blog on agents I basically took away that their advice is you shouldn't use them to solve most problems. [...] 'For many applications, however, optimizing single LLM calls with retrieval and in-context examples is usually enough.'"
  - Role/source: Inferred role: developer, Hacker News (`2025-01-09`) — https://news.ycombinator.com/item?id=42648816

---

## OpenAI — A Practical Guide to Building Agents

### Love
- **R16.** "OpenAI released something that's making a lot of developers and AI enthusiasts pretty excited — a 32-page guide called 'A Practical Guide to Building Agents.' It's a step-by-step manual to help people build smart AI agents using OpenAI tools like the Agents SDK and the new Responses API." *(Note: commenter wrote "32-page"; the published PDF at `cdn.openai.com` has 34 pages.)*
  - Role/source: Inferred role: developer / AI enthusiast, Hacker News (`2025-04-21`) — https://news.ycombinator.com/item?id=43748184
- **R17.** "It is always a good thing to read something from big companies especially if they build it too."
  - Role/source: Inferred role: AI practitioner, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1k590pq

### Hate / Limitations
- **R18.** "I think their definition of agent is a bit too generic: 'Agents are systems that independently accomplish tasks on your behalf'."
  - Role/source: Inferred role: AI practitioner, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1k590pq
- **R19.** "A fully decent overview of the basics. I was looking forward to read about deployment challenges but there was not much about that."
  - Role/source: Inferred role: AI builder, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1k590pq

---

## Ethan Mollick — One Useful Thing

### Love
- **R20.** "Not mentioned yet, Ethan Mollick's One Useful Thing: https://www.oneusefulthing.org/ It helped me get up to speed with gen AI as a graduate school professor and now his posts are the most useful ones I sent to others to help them get oriented."
  - Role/source: Stated role: graduate school professor, Hacker News (`2025-01-06`) — https://news.ycombinator.com/item?id=42612703

### Hate / Limitations
- **R21.** "> I describe what I want, I pay for it, and I judge the result. The conjuring happens somewhere I cannot watch, in hundreds of small choices I never get a vote on. The work has shifted from process to outcome. I no longer steer; I commission.' - Ethan Mollick Yeah...except when things inevitably go wrong (and they always go wrong), 99% of the time it can be traced down to one of those 'small' choices. And, it's the small choices that teach us the biggest lessons."
  - Role/source: Inferred role: software developer, Hacker News (`2026-12-01`) — https://news.ycombinator.com/item?id=50721756
- **R22.** "> Ethan Mollick calls Fable 5.2 'almost' AGI, or 'jagged AGI.' We're still doing this 'sparks of AGI' nonsense, huh?"
  - Role/source: Inferred role: technical commenter, Hacker News (`2026-11-17`) — https://news.ycombinator.com/item?id=50525588
