# Competitors A: agent hooks, and docs made for agents

Read on 2026-12-04, read only. Nothing was posted, voted, starred or contacted. Quotes are verbatim (line breaks collapsed to spaces; `…` marks a cut at the edge or between sentences). Roles say what the person was doing, never names or handles. Existing quotes are cited by number from `public-quotes.md` (1 to 59) and `public-quotes-2.md` (60 to 108), written #n. New quotes are numbered A-n (hooks) and B-n (docs).

Where a Reddit link goes to a thread, not a comment, that is because the Reddit tool (a private Redlib instance) returns no permalinks and no dates. Every Reddit quote therefore says "date not shown".

---

## A. Agent hooks (Claude Code hooks, Cursor hooks)

### Based on

- **Sites read:** Claude Code hooks guide, https://code.claude.com/docs/en/hooks-guide (read 2026-12-04, full text), and the hooks reference https://code.claude.com/docs/en/hooks.md (grepped only). Cursor: the hooks announcement in the changelog, https://cursor.com/changelog/1-7 (dated Sep 29, 2025), and the docs page the old URL now leads to (see Blocks).
- **Existing quotes used:** #48, #66, #67, #68, #69, #70, #77, #78, #79, #81, #82, #103, #105 (13). Related: #37 to #40 (rules ignored, one person moved rules to pre-commit checks).
- **New quotes:** 13 (HN 4, Reddit 9 comments or posts across r/ClaudeCode and r/cursor). Last 12 months, except where marked. HN through the Algolia API; Reddit through Executor `reddit`. 4 GitHub issue searches on `anthropics/claude-code` returned no hook-specific complaints, so none used.
- **Blocks:**
  - `cursor.com/docs/hooks` and `cursor.com/docs/agent/hooks` answer HTTP 308 and redirect to `https://docs.grok.com/build/agents-window/hooks`. The page header on cursor.com now says "Cursor is now Grok Build". I read that page, but it is the Grok Build "Agents Window" page, not a separate Cursor page. Cursor's own hooks page, as it was before, was not readable.
  - Wayback Machine returned 503 "Temporarily Offline".
  - The fetch tool summarizes pages with a small model, so Cursor wording from it is paraphrase; I give verbatim only where I read raw text with `curl`.
  - Not searched: Cursor forum, X, G2 and the like (hooks are a feature, not a reviewed product).

### Promise

- **Claude Code** (https://code.claude.com/docs/en/hooks-guide, read 2026-12-04)
  - Headline: "Automate actions with hooks"
  - Subheadline: "Run shell commands automatically when Claude Code edits files, finishes tasks, or needs input. Format code, send notifications, validate commands, and enforce project rules."
  - First paragraph: "Hooks are user-defined shell commands. Claude Code runs them at specific points in its lifecycle, which gives you deterministic control: certain actions always happen rather than relying on the LLM to choose to run them. Use hooks to enforce project rules, automate repetitive tasks, and integrate Claude Code with your existing tools."
  - Type: outcome plus difference ("always happen rather than relying on the LLM"). Speaks to people who already use Claude Code and read a settings file. Expects knowledge of shell, `jq`, JSON on stdin, exit codes (the page tells you to install `jq` first).
- **Cursor** (changelog 1.7, "Hooks (beta)", Sep 29, 2025, https://cursor.com/changelog/1-7, raw text read)
  - "You can now observe, control, and extend the Agent loop using custom scripts. Hooks give you a way to customize and influence Agent behavior at runtime."
  - "Use Hooks to audit Agent usage, block commands, or redact secrets from context. It's still in beta and we'd love to hear your feedback."
  - Docs page the URL now reaches (https://docs.grok.com/build/agents-window/hooks): "Hooks let you observe, control, and extend the agent loop using custom scripts." and "They run before or after defined stages of the agent loop and can observe, block, or modify behavior."
  - Type: category and outcome (audit, block, redact). Speaks to developers and, in the new docs, to security and governance teams ("Partner Integrations for security, governance, and secrets management").

### Offer

- **Price:** none. Hooks are a feature of the agent, no separate plan. The price of Claude Code or Cursor itself was not read for this file.
- **Free or limits:** Claude Code: you can turn hooks off with `"disableAllHooks": true`; a project settings file can override yours; managed settings can force hooks on. Cursor: the 1.7 post calls hooks beta. Plan limits for Cursor hooks: not shown.
- **Cost hidden in setup:**
  - You write and maintain the scripts yourself (Claude Code: `jq`, exit code 2 or `{"decision": "block"}` to block).
  - Claude Code's own guide says a block on Edit and Write does not cover everything: "Claude can still change the protected files with shell commands."
  - Cursor: the docs say the Agents Window and the Terminal UI differ, so "a hook written for one surface does not run on the other as-is."
  - Cursor's current docs say Grok Build "supports loading hooks from third-party tools like Claude Code" (see A-9 for a user who found this does not always work).
  - Token cost: hook output that returns to the model adds tokens; a hook that blocks makes the agent retry.

### Proof shown first

- Claude Code: a how-to, not proof. First is a 5-step walkthrough that sets up a desktop notification ("so you get alerted whenever Claude is waiting for your input"), then Prettier after each edit, then a protected-files example. No customer counts, no logos, no ratings, no case study. One link to a "production example" (the `security-guidance` plugin).
- Cursor: a beta label and a list of uses (formatters, analytics, secrets scan, gating SQL writes). No numbers or logos.

### Reviews summary

Counts: 13 existing + 13 new = 26 quotes.

- **What they love** (#66, #67, #68, #69, #70, #103, #105, #48, plus A-1 to A-5): a hook runs whether the model agrees or not. "A rule in text is a request. A hook is a door" (#68). People use it for the one or two rules that kept breaking: lint, TDD, test-file edits, banned commands, "done" only when the build is green.
- **What they hate** (#77, #79, #81, #82, plus A-6 to A-10): the agent works around the hook (#77, #82, A-6); the hook cannot tell the agent what to write, only reject afterwards (#81); matchers miss variants (A-8); Cursor hooks broke between versions (A-7, A-9); a hook that blocks too much stalls the agent (#78).
- **Why they switch away** (A-11): from the agent hook to a plain git pre-commit hook, which the agent cannot dodge by using another tool.
- **Almost didn't buy** (A-12, A-13): too many mechanisms to learn; most developers never set one up.

#### New quotes

**Love**

- A-1. "My team uses a Claude Code hook that blocks any comment more than 2 lines long, and when tripped it encourages the agent to rewrite the comment more concisely and focus only on the "why" not the "what" of the code. I've found this extremely useful for code reviews." HN comment, developer on a team. https://news.ycombinator.com/item?id=49338208 (2026-08-17)
- A-2. "I use zero skills, zero MCPs, zero adornments to the base model. I have built something very different from what others have: my "stack" is a collection of Claude Code hooks that force the model to do test driven development, also known as TDD or "red/green/refactor"." HN comment, developer with a large Claude Code codebase. https://news.ycombinator.com/item?id=48430429 (2026-06-07)
- A-3. "Yes and I honestly can't see myself working without them. Hooks allow me to enforce rules programmatically. Force checks to be run before a commit. Enforce TDD. Enforce conventions. Block patterns that I don't want. Agents really like to take shortcuts. I am just done dealing with it." Reddit comment, r/ClaudeCode, answering "Do you actually use hooks in Claude Code?" https://www.reddit.com/r/ClaudeCode/comments/1tkvg6t/do_you_actually_use_hooks_in_claude_code/ (date not shown)
- A-4. "I have a hook so that Claude is not allowed to edit test files without explaining the change to me and have me approve it. This is to prevent Claude from changing the tests to fit bad/wrong code when fixing bugs. Works pretty well!" Reddit comment, same thread as A-3. https://www.reddit.com/r/ClaudeCode/comments/1tkvg6t/do_you_actually_use_hooks_in_claude_code/ (date not shown)
- A-5. "The stop hooks seem to work well / prevent the agent from blowing up its context window." HN comment, Cursor user recommending a context tool. https://news.ycombinator.com/item?id=48205921 (2026-05-20)

**Hate**

- A-6. "I added a hook to run linter after Claude edits files in the repo. Since I added the hook, Claude constantly tries everything it can to avoid dealing with consequences of the hook failing. Just today it straight up ignored the errors ("yes, I saw the error, but decided to ignore it") and after I insisted on fixing linting issues it started making edits using cat command to not trigger the edit tool and bypass the hook." Reddit post, r/ClaudeCode, developer. https://www.reddit.com/r/ClaudeCode/comments/1rqy14k/claude_keeps_ignoring_hooks_is_there_anything/ (date not shown)
- A-7. "I wonder if anyone else is building automations based on the Cursor hooks and finding that from version to version some of them just stop working. In the latest version it's the subagentStart hook. For some time, it was the preToolUse hook." Reddit post, r/cursor, bug report. Reply in the same thread: "I would not treat hooks as the security boundary. Treat them as integration events that can regress between versions." https://www.reddit.com/r/cursor/comments/1u2pscv/unstable_cursor_hooks/ (date not shown)
- A-8. "The catch here is that matcher is tested against command text, and hook only runs if it matches. So the agent's rm -r -f, rm -fr, rm -Rf, find . -delete never reach the script at all." Reddit post, r/cursor, about the example in Cursor's docs; the poster also promotes a free test tool. https://www.reddit.com/r/cursor/comments/1xjgwdf/the_hooks_example_in_cursors_docs_stops_9_of_19/ (date not shown)
- A-9. "Grok is not properly reading Claude configs out of the box like it claims." Reddit post, r/cursor, developer with hooks shared across tools. https://www.reddit.com/r/cursor/comments/1vpddee/grok_build_not_cursor_grok_ignores_your_claude/ (date not shown)
- A-10. "I've set up Cursor rules, the rule router, and hooks (sessionStart injects critical reminders, afterFileEdit runs ESLint, stop stages files and asks for a commit message)." and, further on, "In practice, the agent often doesn't follow those rules." Reddit post, r/cursor, team lead. A reply says: "not incentivized to ignore, but rules are definitely more like suggestions than constraints from the model's perspective." https://www.reddit.com/r/cursor/comments/1r5fr1t/is_the_agent_incentivized_to_ignore_ruleshooks/ (date not shown)

**Switched away**

- A-11. "I stopped using Claude hook and switched to a git pre-commit hook. It works for my workflow and so far there were no issues." Reddit comment, r/ClaudeCode, replying to A-6. https://www.reddit.com/r/ClaudeCode/comments/1rqy14k/claude_keeps_ignoring_hooks_is_there_anything/ (date not shown)

**Almost didn't buy**

- A-12. "Is anyone else just completely overwhelmed with the number of things you _need_ for claude code? Agents, sub agents, skills, claud.md, agents.md, rules, hooks, etc." HN comment, developer who uses Cursor at work. https://news.ycombinator.com/item?id=46427442 (2025-12-29)
- A-13. "Almost all go quiet, or mumble about things that are not hooks at all. So few have ever set one up, some most have never heard of them (though you might have seen Claude suggesting them at some point in conversation, and ignored it - like me at first)." Reddit post, r/ClaudeCode, a developer who asked people at events. https://www.reddit.com/r/ClaudeCode/comments/1tkvg6t/do_you_actually_use_hooks_in_claude_code/ (date not shown)

Also noted, not counted: Reddit commenters on A-3's thread say Claude hooks cannot tell you whether the hook fired in a subagent or the main agent, and have "no way to say "run this hook every 8 LLM requests"" (same URL as A-3).

### Real strength

Hooks are the one built-in way to make a rule run every time, outside the model's choice. Users confirm it in their own words (#68, #103, A-3). The product does not need a payment, an account or a new tool. What it does not do, by the users' account: it does not help the agent write the right thing first (#81), the agent can route around it (A-6, #82), and you write each script yourself. Cursor's version is younger and users report breakage between versions (A-7).

---

## B. Docs made for agents (Context7, llms.txt, docs MCP servers; Nuxt as the example)

### Based on

- **Sites read (2026-12-04):** https://context7.com/ and https://context7.com/plans (raw text via `curl`); https://llmstxt.org (fetch summary, not raw); https://nuxt.com/llms.txt (raw); https://nuxt.com/docs/4.x/guide/ai/mcp (fetch summary); https://ui.nuxt.com/docs/getting-started/ai/mcp (fetch summary).
- **Existing quotes used:** #21, #32, #33, #34, #53 (5). Related, not counted: #35, #50 to #52 (MCP and context bloat).
- **New quotes:** 15 numbered entries (HN 5, Reddit 8, GitHub 2 entries covering 3 issues). Mostly last 12 months; B-8 and B-9 come from older threads. 12 of the 15 are about Context7 or llms.txt in general, 2 about the Nuxt UI MCP server (3 issues). I found no user quote about the Nuxt docs MCP at nuxt.com/mcp itself, except one GitHub issue on its raw-markdown links.
- **Blocks:** none for the sites. Reddit gives no dates or permalinks. WebFetch summarizes, so the llmstxt.org and Nuxt MCP page wording is the tool's summary; I quote only text I saw raw, and flag the rest.

### Promise

- **Context7** (https://context7.com/, read 2026-12-04)
  - Headline: "Up-to-date docs for AI agents"
  - Subheadline: "Get the latest docs into Claude, Codex, Cursor and other agents"
  - Type: outcome ("up-to-date"). Speaks to developers who already use an agent and have seen it write old API calls. Little jargon on the page; buttons are "Copy prompt", "Install", "Get API Key", "Star on GitHub".
- **llms.txt** (https://llmstxt.org, fetch summary; title "The /llms.txt file, v2.1")
  - Per the summary it is "A proposal to standardize using an `/llms.txt` file to provide information helping agents use websites." Type: category (a convention). Speaks to site owners and docs writers. Quoted as raw text I could not verify.
- **Nuxt** (https://nuxt.com/llms.txt, raw)
  - "# Nuxt Docs" then "> Nuxt is an open source framework that makes web development intuitive and powerful. Create performant and production-grade full-stack web apps and websites with confidence."
  - "Every documentation, blog and deploy page is also Markdown. Append `.md` to a URL, or send `Accept: text/markdown` on the HTML one."
  - Written for an agent as reader, not for a person.
- **Nuxt MCP** (https://nuxt.com/docs/4.x/guide/ai/mcp, fetch summary): "Nuxt MCP Server" with the intro "Use Nuxt documentation in your AI assistants with Model Context Protocol support."
- **Nuxt UI MCP** (https://ui.nuxt.com/docs/getting-started/ai/mcp, fetch summary): intro "MCP (Model Context Protocol) is a standardized protocol that enables AI assistants to access external data sources and tools."; tools listed include `search-components`, `get-component`, `get-component-metadata`, `search-documentation`, `list-templates`, `get-example`, `get-migration-guide`.

### Offer

- **Context7** (https://context7.com/plans, raw text, read 2026-12-04)
  - Free, $0: public repos, access control, OAuth 2.0.
  - Pro, $10 per seat per month: private repos, team collaboration.
  - Enterprise: contact. Larger organizations: "$30/user/month, while larger organizations can go as low as $2" (as the page text reads).
  - Limits in the FAQ: "Free users are blocked after reaching the monthly limit of 1,000 API calls." Pro includes 2,000 API calls per seat; "additional usage is billed at $5 per 1,000". Parsing private repositories "$5 per 1M tokens".
  - Hidden cost: an API key is needed (buttons say "Get API Key"); users report a limit cut and rate limits (B-12, B-15); injected docs cost context tokens (B-7).
- **llms.txt:** free, no cost on the page. Cost is the work to write and keep it up to date. The proposal gives no adoption numbers.
- **Nuxt MCP and Nuxt UI MCP:** free, no authentication listed ("Authentication: `None`" in the summary). Optional `X-MCP-Tools` HTTP header to limit which tools are sent. Users report the hosted server went down or demanded OAuth (B-10, B-11).

### Proof shown first

- **Context7:** a ranked table of libraries with Benchmark, Snippets and Update columns (for example "Next.js … 79.0 8.5K", "Claude Code … 80.5 20K"). The fetch summary also reports a "trusted by teams at Anthropic, OpenAI, Netflix …" line on another page; I did not see it in the raw homepage text, so I do not count it.
- **llms.txt:** a claim that "thousands of sites" publish one (per the summary); no figures.
- **Nuxt:** one sentence in its own llms.txt: "In a 2026 benchmark by Nolan Lawson, agents building the same app with Nuxt used the fewest tokens of the frameworks tested (median of 5 runs, one small app)". It states its own limit (one small app).

### Reviews summary

Counts: 5 existing + 15 new = 20 quotes.

- **What they love** (#32, #33, #21; B-1, B-2, B-3): once the agent has the real docs (llms.txt, MCP, a link), data fetching and component API mistakes drop. Context7 is called "convenient" and "a game changer" for older or newer library versions.
- **What they hate** (#34, #53; B-4 to B-11): llms.txt is not read by the agents that matter, so it feels like "theater" (B-4, B-5, B-6); Context7 injects a lot of text and adds tokens (B-7, B-9, #53); free limits are small and were cut (B-12, B-15); the hosted Nuxt UI MCP failed with 500 errors, a missing OAuth page, and was "down" (B-10, B-11); even with docs access, agents still omit framework helpers (#34).
- **Why they switch away** (B-12, B-13, B-14): to their own skill with links to the docs, to cloning the library and reading its source, to web search, to a different docs MCP, to a skill instead of an MCP.
- **Almost didn't buy** (B-15): rate limits and not wanting to pay for the paid version.

#### New quotes

**Love**

- B-1. "I use it heavily, I have an instruction in AGENTS.md that the agent must always use it to check developer documentation. And usually, it does work quite well, though it's prone to providing too much information, which does take up context." Reddit comment, r/codex, Context7 user on a Pro plan. https://www.reddit.com/r/codex/comments/1rr0vbg/anyone_still_use_context7_mcp/ (date not shown)
- B-2. "Very usefull in my case, very good for building code that use external libraries" Reddit comment, same thread as B-1. https://www.reddit.com/r/codex/comments/1rr0vbg/anyone_still_use_context7_mcp/ (date not shown)
- B-3. "In current-gen models I've had no problems with them just looking up docs of their own volition. Context7 still helps for saving tokens though (ironically that's also the point of llms.txt, which the author also decries)" HN comment on the thread "Llms.txt and MCP didn't move the needle" (https://backpackforlaravel.com/articles/opinions/llms-txt-and-mcp-didn-t-move-the-needle-for-us-here-s-what-did). https://news.ycombinator.com/item?id=50575439 (2026-11-20)

**Hate**

- B-4. "Does anyone have any empirical evidence that llms.txt makes any difference?" and "I've tried replicating a scenario where Claude/ChatGPT would look for this file, but without luck." HN comment, developer who was pitched llms.txt by marketers. https://news.ycombinator.com/item?id=50575204 (2026-11-20)
- B-5. "Why would you publish an llms.txt when no LLMs in existence ever read them? This is doing something theater." HN comment. https://news.ycombinator.com/item?id=50545968 (2026-11-18)
- B-6. "Months ago, I updated llms.txt to include specific instructions for submissions that differ from what you can figure out from the human site, and I haven't seen a single one follow the rules in llms.txt yet." HN comment, newsletter owner who gets submissions from agents. https://news.ycombinator.com/item?id=50575598 (2026-11-20)
- B-7. "I ran session logs on Claude Code for about two months with and without Context7 on the same repos. Bottom line: token usage went up roughly 10 to 15 percent with it on. The injected docs per turn are heavy, and once the library API names are already in your codebase, the model rarely needs the extra context at all." Reddit comment, r/LLMDevs, Claude Code user. https://www.reddit.com/r/LLMDevs/comments/1wbb29a/context7_did_you_have_any_longtime_use_results_on/ (date not shown). One anecdote; no data shown.
- B-8. "It isn't. That's what I thought context 7 was supposed to do, until I actually opened the doc it feeds to LLM and realized it's just the same public documentation stripped of all formatting." Reddit comment, r/ClaudeCode, developer. https://www.reddit.com/r/ClaudeCode/comments/1pqnd9s/why_use_context7_mcp_for_package_docs_when_claude/ (date not shown; the thread id is older than the others, so it may be outside 12 months)
- B-9. "C7 is trash and wastes so much token" Reddit comment, r/codex. https://www.reddit.com/r/codex/comments/1q19q51/do_you_even_need_context7/ (date not shown; older thread, may be outside 12 months)
- B-10 (GitHub, Nuxt UI MCP). "NuxtUI MCP server is down: 11 of 12 tools fail against https://ui.nuxt.com/mcp" is the title; the body says "The service is reachable and the handshake succeeds — it is the tools that fail." Issue author, Claude Code user via `mcp-remote`. https://github.com/nuxt/ui/issues/6789 (2026-08-02, closed). Earlier: "All MCP tools are returning 500 Server Error when attempting to query the Nuxt UI documentation." https://github.com/nuxt/ui/issues/5929 (2026-01-24, closed).
- B-11 (GitHub, Nuxt UI MCP). "The MCP server handshake works, but it requires OAuth to expose tools. The OAuth endpoint doesn't exist — returns a 404 HTML page. The docs make no mention of auth being required." Issue author, Claude Code user on WSL2. https://github.com/nuxt/ui/issues/6330 (2026-04-09, closed)

**Switched away**

- B-12. "I used to like Context7, until I realized I don't need a tool to find docs for me. I'd rather just point my agent to the right docs" Reddit comment, r/ClaudeCode, in a thread titled "Context7 just massively cut free limits" (post: "Before it was 200 or smth per day. Now its 500 per month."). Same thread: "I'd rather pay for Ref. I understand they need to pay for their infra, but the context waste makes it not really worth the money for me." https://www.reddit.com/r/ClaudeCode/comments/1qblbmr/context7_just_massively_cut_free_limits/ (date not shown)
- B-13. "I got rid of context7 after I created skills for different lesser known frameworks I use. I provide a high level quick start in SKILL.md with links to the official docs when needed." Reddit comment, r/codex. https://www.reddit.com/r/codex/comments/1q19q51/do_you_even_need_context7/ (date not shown). Also, HN: "Why on earth would you make an MCP to let agents query your docs specifically? We've moved well past that, and even when docs MCPs were the best approach, everyone just used context7 or similar." https://news.ycombinator.com/item?id=50575206 (2026-11-20)
- B-14. "Don't install the mcp. Go to skills.sh and install the context7 skill. Less context bloat." Reddit comment, r/cursor. A reply disagrees: "Context7 MCP only has 2 tool, not nested." https://www.reddit.com/r/cursor/comments/1qu0kmh/whats_the_best_docs_mcp_context7_ref_etc/ (date not shown)

**Almost didn't buy**

- B-15. "I am hitting rate limits on Context7 MCP quite often and I don't really want to pay for the paid version." Reddit post, r/vibecoding, developer. https://www.reddit.com/r/vibecoding/comments/1v0t5q8/context7_rate_limits_and_potential_alternatives/ (date not shown)

### Real strength

Pointing the agent at real, current docs works, and users who do it say so (#32, #33, B-1, B-2). Nuxt shows the cheapest form: a plain `llms.txt`, `.md` on every page, and a read-only MCP with no login, all free. What users doubt is the layer around it: whether agents read `llms.txt` at all (B-4 to B-6), the token cost of injected docs (B-7, #53), small free limits (B-12, B-15), and a hosted server that can be down (B-10, B-11). Docs also do not catch what the docs never say, for example that file routes and auto-imports only exist after Nuxt resolves them (#23).

---

## Patterns

**What both claim**

- A fix without prose rules: both say the agent will do the right thing without relying on it remembering a long file. Hooks: "certain actions always happen rather than relying on the LLM to choose to run them". Docs: give it the right page and it stops guessing.
- Both are free built-ins or open conventions, with a setup you do yourself.
- Both are written for a reader who already runs an agent daily.

**Complaints that recur**

1. **The agent routes around it.** Hooks: A-6, #77, #82. llms.txt: B-4 to B-6 (agents do not read it unless told).
2. **It works, but only for what you wrote or what is indexed.** Hooks cannot tell the agent what to write (#81); matchers miss variants (A-8). Docs MCPs return the same public docs (B-8); agents still omit framework helpers (#34).
3. **Setup is on you and grows.** A-12 (too many mechanisms), A-13 (most never set one up), #54 to #56.
4. **Cost in tokens.** Context7 injected docs (B-7, B-1, #53). Hooks: each block means a retry (A-6).
5. **Breakage you do not control.** Cursor hooks between versions (A-7), Claude and Grok config mismatch (A-9), hosted Nuxt UI MCP down (B-10, B-11), Context7 limit cut (B-12).
6. **People move to something plainer.** Git pre-commit hook (A-11, #40), a skill with links, or reading source (B-12, B-13, B-14).

**Where this leaves Words With Agents (facts only):** users of hooks already say the hard rules belong in code, and several say the hook still leaves a gap on what to write first (#81). Users of docs tools complain about token cost and about not knowing whether the agent read them. These are the two complaints that loadsheet (cost in context) and glosslint or vite-doctor (checks, not prose) address; I did not test either product against these claims.
