# Public quotes 2: objections, decision moments, Reddit, Discord, non-Nuxt

Collected 2026-12-04, read only. 49 new verbatim quotes, numbered 60 to 108 (the first file ends at 59). No names or handles. Quotes are trimmed with "…" only at the edges or between sentences; no word was changed (markdown line breaks collapsed to spaces; one double space collapsed). Roles say what the person was doing, not who they are. Where the person is also selling or building a tool in the same post, the role says so.

## Sources searched, counts, blocks

| Source | What I ran | Quotes used |
|---|---|---|
| Reddit, through the Executor `reddit` app (a private Redlib instance) | 19 searches (CLAUDE.md / AGENTS.md ignored, hooks vs rules, lint rules for agents, MCP per client and config drift, agent-friendly CLI, llms.txt, Svelte/Next.js/Nuxt agent mistakes), then about 40 thread reads (post body and comments) in r/ClaudeAI, r/ClaudeCode, r/codex, r/cursor, r/mcp, r/AI_Agents, r/vibecoding, r/nextjs | 35 |
| Discord, read only, in servers Maxi is already in | Message search (GET) in Nuxt, Vite Land, e18e, Agentic JS Tools, RuleKit, Coding Garden, Matt's AI Heroes, Tinkerer Club and a few more; about 45 searches, then 8 single-message reads | 8 |
| X, through Executor SuperX | 9 `find_inspiration` searches (relevance-ranked, last 60 to 90 days); 3 `triage_posts` calls failed | 6 |
| Hacker News, dev.to, Lobsters, GitHub Discussions | not searched (budget; one web search returned only dev.to listicles) | 0 |

**What blocked me or limited the result**

- **Reddit works now through Executor's `reddit` app** (Redlib), unlike `www.reddit.com/...search.json` (403) in the first round. Limits: the tool returns **no post or comment dates**, so every Reddit quote says "date not shown", and **no comment permalinks**, so the link is the thread. Thread reads are slow (2 to 50 s) and sometimes time out; I retried. Search is keyword-exact, so long queries return little.
- **Discord:** I used the in-page `GET /api/v9/guilds/<id>/messages/search` that `sites/discord.com.md` describes for reads, with the session header held in a page variable (never printed; deleted afterwards, tab closed). Discord returned HTTP 429 after about 35 searches, which cut the second batch short (Tinkerer Club, ui.sh, Better Auth and Devframe were partly or wholly rate limited). Vite Land, e18e, Coding Garden and Agentic JS Tools had 0 to 3 hits each, and the Nuxt hits were mostly older or bot posts (the `#ask-nuxi` bot summaries are not quotes). Forum posts and threads show no channel name through search, so one channel is marked "name not resolved". I did not send, react, join or open any DM.
- **X:** `triage_posts` only accepts `max_age_days` up to 7 and then failed on my first try, so I did not retry (credits). `find_inspiration` ranks by reach, so it surfaces influencer and promo posts more than people describing a problem; I kept only first-person posts. I could not read the replies under the large posts (one post on rules files has 373 replies), which would be the richest X source. Texts that end with "…" were already cut by the source.
- Still thin after this round: agent-readable CLI output (4 quotes, all Reddit), anyone who uses vite-doctor, glosslint, loadsheet or readerly by name (none found).

---

## 1. Reddit

Links go to the thread, not the comment. Dates are not shown by the source.

### Rules files get ignored, rot, or grow

60. "It’s supposed to. But it doesn’t. If you have very clear instructions to do something it will still ignore it. No matter how good and clear your Claude.md file."
    r/ClaudeAI commenter, date not shown — https://www.reddit.com/r/ClaudeAI/comments/1ldugmg/this_is_why_claude_code_sometimes_ignore_your/

61. "Claude.md is just more context, not a rule. So if it's 300kb with 300kb of memories then there's too much context for Claude to pay attention to any one rule."
    r/ClaudeCode commenter, date not shown — https://www.reddit.com/r/ClaudeCode/comments/1y0t4tj/claude_code_litteraly_ignored_my_claudemd/

62. "AGENTS.md is read once at session start, then it sits in the transcript while the agent fills context with file reads and tool output. Output format rules are the first ones to slip and nothing rereads the file mid-session, which fits all 7 chats failing the same way. Put the diagram rule in the message where you ask for the explanation, or check the reply outside the model and fail it when the tag is missing."
    r/codex commenter (on a post where one AGENTS.md rule was skipped in 7 chats), date not shown — https://www.reddit.com/r/codex/comments/1x7ms4i/codex_ignored_the_same_agentsmd_instruction/

63. "The problem nobody warned me about: those files rot. We wrote ours at launch. Six months later half the rules in it are wrong. A pattern we deprecated, a library we dropped, a decision we reversed after an incident. The file still confidently tells the agent to do the old thing, and the agent does it, because why wouldn't it."
    r/cursor poster maintaining several repos, date not shown — https://www.reddit.com/r/cursor/comments/1uldhvv/anyone_else_find_their_claudemd_agentsmd_files/

64. "Our rules started small and useful. Over time it got long, some rules overlap, and nobody is fully sure which ones are still true. Cursor reads all of it on every task even when most of it has nothing to do with the file it is editing. And it still misses the things that matter most - decisions that were made in a PR discussion and never made it into the rules."
    r/cursor poster on a team, date not shown — https://www.reddit.com/r/cursor/comments/1wx8wab/team_rules_files_how_big_did_yours_get_before_it/

65. "A rule gets ignored, you add a paragraph, the file grows, other rules get weaker."
    r/ClaudeCode poster writing about rules files, date not shown — https://www.reddit.com/r/ClaudeCode/comments/1xf2pkt/stop_paying_to_polish_agentsmd_claudemd_keep_it/

### The decision moment: moving a rule into a check

66. "For months my CLAUDE.md held a list of rules. Never run the deploy script. Do not touch the migrations folder. Always run the formatter before committing. They worked most of the time, which is the problem. Most of the time is not a guarantee, and the misses showed up right when I had stopped watching."
    r/ClaudeAI poster who moved rules into hooks, date not shown — https://www.reddit.com/r/ClaudeAI/comments/1ucnasw/i_stopped_writing_rules_in_claudemd_and_started/

67. "Every few days there's a post here about Claude Code deleting something it was told not to touch. … the pattern is always the same: the rule was in CLAUDE.md or the prompt, and it was ignored anyway. You can't prompt your way out of that. An instruction is something the model weighs, and deep into a long task it sometimes weighs it wrong."
    r/ClaudeAI poster who builds in this area (hook tooling), date not shown — https://www.reddit.com/r/ClaudeAI/comments/1wqxy9p/my_claudemd_rules_kept_getting_ignored_a_tiny/

68. "Same here. Rules in CLAUDE md held for a day or two. What worked for me was three small hooks instead of rules. … Plus a script that once a month counts how many times each hook actually fired. A hook that never fired gets deleted. A rule in text is a request. A hook is a door"
    r/ClaudeAI commenter, date not shown — https://www.reddit.com/r/ClaudeAI/comments/1wqxy9p/my_claudemd_rules_kept_getting_ignored_a_tiny/

69. "This matches what I see running my own agent: a line in CLAUDE.md is something it weighs, a hook is something it runs into. In my setup the hard lines (never pay for anything, never delete posts, never print a secret) still live in rules files, which is exactly the weak spot you describe."
    r/ClaudeAI commenter running their own agent, date not shown — https://www.reddit.com/r/ClaudeAI/comments/1wqxy9p/my_claudemd_rules_kept_getting_ignored_a_tiny/

70. "Most of how my Claude Code agents behave lives in CLAUDE.md, and for most rules that's fine. A few kept breaking though, and it was always the same shape. The rule was there, the model had read it, and on that particular turn the task pulled harder. … I added a line for exactly that case and it still slipped now and then. So it's a Stop hook now."
    r/ClaudeCode poster (rule: reply in Hebrew), date not shown — https://www.reddit.com/r/ClaudeCode/comments/1xojgnr/a_claudemd_rule_is_a_request_a_hook_is_a_guarantee/

71. "… the model is confident, fast, and wrong just often enough that you cannot catch it by reading. So I spent about two weeks building the environment before I let an agent write a single user-facing feature. The whole idea is gates, not guidelines …"
    r/ClaudeAI poster, solo builder of a product with customer data, date not shown — https://www.reddit.com/r/ClaudeAI/comments/1v6aum2/what_i_moved_out_of_claudemd_and_into_hooks_after/

72. "Negative contraints don't go well with agents, like "don't you ever think about elephants" stuff. If you have strict guidelines, make them machine-executable so that the agents can run it and figure what has gone wrong. If you don't have any, let them write one."
    r/codex commenter, date not shown — https://www.reddit.com/r/codex/comments/1ve9nxe/why_does_codex_constantly_overengineer_code_and/

73. "AGENTS.md is not the place for hard rules and conventions. Agents lie, cheat and take shortcuts. Either you review very very carefully with a lot of discipline and steer them (which actually can work out and can be a net gain in velocity) or you enforce those hard rules with something that is deterministic. Custom linting rules work great."
    r/cursor commenter, date not shown — https://www.reddit.com/r/cursor/comments/1uldhvv/anyone_else_find_their_claudemd_agentsmd_files/

74. "it's smart enough to run the lint command and fix the warnings/errors itself but how about respecting it in the first place so it wonr happen?"
    r/vibecoding poster, date not shown — https://www.reddit.com/r/vibecoding/comments/1pzal8r/how_to_make_ai_respect_linting_rules/

75. "They're not deterministic, they will never follow any rule deterministically. Would you expect a human coder to follow all the rules in your codebase? If so, why have a lint command? We invented CI/CD for this purpose."
    r/vibecoding commenter, date not shown — https://www.reddit.com/r/vibecoding/comments/1pzal8r/how_to_make_ai_respect_linting_rules/

76. "AGENTS.md is great until the one rule that matters gets skipped, so I tried this instead of adding MORE words."
    r/codex poster who built a tool that turns a rule into a pre-commit check, date not shown — https://www.reddit.com/r/codex/comments/1y30cy5/had_codex_turn_my_agentsmd_rules_into_precommit/

### Objections: why not a tool, a check or a hook

77. "I saw several times how my hook was directly blatantly ignored. Direct orders (read file X). When I asked it mentioned it thought it was an automated reply and didn't pay attention to it."
    r/ClaudeAI commenter (hooks did not hold either), date not shown — https://www.reddit.com/r/ClaudeAI/comments/1ucnasw/i_stopped_writing_rules_in_claudemd_and_started/

78. "True, and it cuts both ways: make every rule a hard block, and your agents spend the day stuck. We only hard-block the few things that would really hurt. The rest stay requests"
    r/ClaudeCode commenter, date not shown — https://www.reddit.com/r/ClaudeCode/comments/1xojgnr/a_claudemd_rule_is_a_request_a_hook_is_a_guarantee/

79. "Agents will fix a failure caused by a Git hook, too. Our local environments had Git hooks long before agents and they still work today whether developing with or without agents."
    r/ClaudeAI commenter (existing Git hooks are enough), date not shown — https://www.reddit.com/r/ClaudeAI/comments/1w1q0j0/enforce_code_style_on_claude_code_with_a_hook_not/

80. "Handle this by not writing excessively large agent md files. Most projects don't need these at all. You mention libraries and patterns as examples. None of that needs to be in the md file. The agents know how to code. If your repo has consistent patterns and standards they will follow it."
    r/cursor commenter, date not shown — https://www.reddit.com/r/cursor/comments/1uldhvv/anyone_else_find_their_claudemd_agentsmd_files/

81. "The gap I keep hitting is the step before that: the agent still has to understand what a change touches to write the right thing in the first place, and a hook can’t give it that, it can only reject it afterwards."
    r/cursor commenter, date not shown — https://www.reddit.com/r/cursor/comments/1uldhvv/anyone_else_find_their_claudemd_agentsmd_files/

82. "This is the way, however agents can edit git hook definitions to slip through the checks instead of respecting them. How do you prevent that?"
    r/codex commenter, date not shown — https://www.reddit.com/r/codex/comments/1y30cy5/had_codex_turn_my_agentsmd_rules_into_precommit/

83. "I spent way too much time building out an elaborate system of sub-agents, custom hooks, and a 500-line CLAUDE.md, only to realize I get cleaner, faster results with a minimal 30-line rules file and direct, iterative prompting."
    r/ClaudeCode poster, date not shown — https://www.reddit.com/r/ClaudeCode/comments/1ya0y2c/unpopular_opinion_overengineering_claudemd_and/

84. "I maintain a linter that ships a rule pack embedded in the binary. 26 rules, 9 languages, each one a YAML file. A good number of them target what agent-written code does wrong: a stub that compiles, a test that asserts nothing, an error discarded silently, a suppression comment with no reason. 13 of the 26 default to off."
    r/AI_Agents poster, linter maintainer (post title: "The lint rules that catch agent-written code are mostly the ones I had to turn off"), date not shown — https://www.reddit.com/r/AI_Agents/comments/1w3e38y/the_lint_rules_that_catch_agentwritten_code_are/

### A trigger moment outside Nuxt (Next.js)

85. "We're on the Next.js App Router, about 200 routes, and most new features come from agents. Twice this month server only code ended up in the client bundle. The first one: an agent added "use client" to a component so a hook would work, and that component imported a helper that read process.env for an internal API key."
    r/nextjs poster on a team, date not shown — https://www.reddit.com/r/nextjs/comments/1yckr3d/agents_keep_pulling_server_only_code_into_our/

### MCP servers behave differently per client

86. "I have MCP servers configured in Claude Code, Cursor, and VS Code, and every time I add/update one I'm manually syncing 3 different config files. It's easy to end up with drift where one client has a stale version of a server and you don't notice until something breaks."
    r/mcp poster (also building a sync tool), date not shown — https://www.reddit.com/r/mcp/comments/1uki8ko/how_are_you_all_handling_mcp_config_drift_across/

87. "i just centralize everything in one config repo and symlink it. not elegant but it works across claude code, cursor and codex. the bigger problem for me has been auth drift - especially with oauth-based servers. each platform has a different token expiry pattern and the agent cant self-heal when auth breaks. it just returns empty results and the user thinks the tool is broken."
    r/mcp commenter, date not shown — https://www.reddit.com/r/mcp/comments/1uki8ko/how_are_you_all_handling_mcp_config_drift_across/

88. "On June 5 they changed one tool's input schema to pass a directory review, which put a oneOf at the root. Some clients dropped that tool for 17 days, with no error on the server or in the client."
    r/mcp poster retelling another developer's report, date not shown — https://www.reddit.com/r/mcp/comments/1x4xl9g/5_ways_an_mcp_tool_silently_disappears_from/

89. "… the "agent just worked around it" part is the scary bit imo. tools/list tells you the tool is gone, but not that the agent started doing the job with something else, and that second thing can stick around even after the tool comes back."
    r/mcp commenter, date not shown — https://www.reddit.com/r/mcp/comments/1x4xl9g/5_ways_an_mcp_tool_silently_disappears_from/

90. "I have a working remote mcp server that is an oauth protected resource. It works in MCP Inspector, mcp-remote, Cursor, VSCode. But not Claude :("
    r/mcp commenter, date not shown — https://www.reddit.com/r/mcp/comments/1md3sub/custom_mcp_server_works_in_cursor_not_in_claude/

### Agent-readable CLI and tool output

91. "Where the API mindset hurts me most is the output. A REST endpoint returns everything and the client picks fields, but the model pays for every token it reads. I'd return a trimmed, task-shaped result plus the ids it needs for the next call. Same with errors: a bare 400 is useless, while "start_date must be before end_date, got 2026-12-09" lets the model fix it in one retry."
    r/mcp commenter, date not shown — https://www.reddit.com/r/mcp/comments/1ybzdhb/mcps_arent_apis_stop_treating_them_like_one/

92. "Been building a CLI that's used by both people and AI agents (the agent just runs it through its bash tool). designing for an agent turned out pretty different from designing for a human"
    r/AI_Agents poster, CLI author, date not shown — https://www.reddit.com/r/AI_Agents/comments/1v2gjax/designing_an_agentfriendly_cli_what_am_i_missing/

93. "One thing I’d add is a machine-readable side-effect contract per command: what files, network calls, or remote resources it may touch, plus whether the operation is idempotent. Agents handle CLIs much better when they can plan around dry-run output, stable JSON schemas, and a safe retry rule instead of guessing from human help text."
    r/AI_Agents commenter, date not shown — https://www.reddit.com/r/AI_Agents/comments/1v2gjax/designing_an_agentfriendly_cli_what_am_i_missing/

94. "Without a contract, it’s just hoping the author described it correctly in the --help. I’ve been burned too many times by some random CLI that touches .git/config and doesn’t mention it."
    r/AI_Agents commenter wrapping agent CLIs in a task runner, date not shown — https://www.reddit.com/r/AI_Agents/comments/1v2gjax/designing_an_agentfriendly_cli_what_am_i_missing/

---

## 2. Discord (read only; message links)

Server and channel names are given; no author names.

95. "I have claude.md full of instructions, but it doesn't always work still"
    Nuxt dev, Discord (Nuxt server, #💬・general), 2025-11-08 — https://discord.com/channels/473401852243869706/473406506579263488/1436822810482839615

96. "where would you put a custom rule like "never use else" in the codebase? I added it to the claude.md file at the root, but under /components/claude.md, this rule is missing. Now Claude uses else when generating new components. Probably the best approach would be to add a custom ESLint rule. In general, I think ESLint rules are more effective than using claude.md or Cursor rule files."
    Vue dev, Discord (RuleKit server, #chat), 2025-07-13 — https://discord.com/channels/1384561840759246849/1385650699337072842/1393853766952030208

97. "repeats the same mistakes constantly, used claude, same issue. Used codex same issue, but codex is generally better, and is what i use now pretty much exclusively. I just ask codex, document every newly built feature and bug fix to an .md file. And i also have a defaults.md which i let codex update with project specific 'quirks', in the 'base prompt' i tell claude to check defaults.md … And that works fairly well."
    Developer switching between agents, Discord (Tinkerer Club, channel name not resolved), 2026-04-06 — https://discord.com/channels/1465323078971297981/1490641922803499051/1490700512310333500

98. "at this point in the codebase and with claude there's so many eslint rules, tests, agent rules, agent reviews, etc, that I don't really have to review the code in PRs anymore."
    Solo developer, 4 years in one codebase, Discord (Matt's AI Heroes, #general), 2026-10-11 — https://discord.com/channels/1316387060357140520/1316387061036482654/1558942152380260433

99. "When using coding agents, I’ve noticed they tend to create lots of unnecessary database fields and models instead of deriving values from existing data. How can I prevent schema bloat and encourage agents to keep the database design lean, simple, and maintainable?"
    Developer using coding agents, Discord (Matt's AI Heroes, #general), 2026-10-16 — https://discord.com/channels/1316387060357140520/1316387061036482654/1560560629100716052

100. "Due to the accelerated use of AI in our company the past 6-12 months, and some people not having seen specific lines of code in months, comments and documentation went off the cliff. … the code comments and documentation leads to an insanely high initial context of 50-60k when starting any conversation"
     Developer on a team, Discord (Matt's AI Heroes, #ai-hero), 2026-09-10 — https://discord.com/channels/1316387060357140520/1316389272470945843/1547519296308256789

101. "I haven't tried a skill but I would say it's better to not have a skill for it and just 2-3 sentences in CLAUDE.md"
     Claude Code user, Discord (Agentic JS Tools, #docs), 2026-01-31 — https://discord.com/channels/1466389419496833047/1466393904143270051/1467204119117697350

102. "claude desktop doesn't infer the claude.md file the same way that claude code does. You can certainly commit your project to github, sync the repo in your project context, but these rules would be more like guidelines to claude desktop."
     Claude user, Discord (RuleKit server, #chat), 2025-07-09 — https://discord.com/channels/1384561840759246849/1385650699337072842/1392498315127423028

---

## 3. X

Links go to each post. Roles are inferred from the post text only.

103. "A rule in CLAUDE.md is a wish. A failing build is a fact. My Claude Code Stop hook won't let the agent end its turn until a fresh, green Surefire report exists. It reads the report, not the console output."
     Java dev using Claude Code with a Stop hook, X post, 2026-10-14 — https://x.com/simas_ch/status/2110256973711077597

104. "Claude Code works great for the first hour. Then it forgets the rules I gave it at the start. How are you handling long sessions?"
     Claude Code user, X post, 2026-11-14 — https://x.com/omarvvvr/status/2121713524699271418

105. "idk if i'm just behind the times but i set up claude code + codex hooks that tell agents how long commands took to run and warns them when they're in a slow iteration loop and it... works? like i was soooo tired of my agents running 30 min…"
     Developer using Claude Code and Codex, X post, 2026-11-04 — https://x.com/thomasboser/status/2118069991073517975

106. "Can I ask a dumb question? Why does every AI agent apologise right before doing the exact same mistake again?"
     Developer using coding agents, X post, 2026-11-17 — https://x.com/thenowhereway/status/2122626039235121613

107. "Every time I start a new session, my agent has to re-learn what everything in my project it from scratch. This is such a repetitive waste of tokens. AGENTS [dot] md doesn't solve this either because it's hard to keep it up to date and stil…"
     Developer using coding agents, X post, 2026-10-20 — https://x.com/serious_mehta/status/2112476763339001919

108. "Claude skipped 422 steps written in my skill in 21 days 168 times it answered without opening the file it needed"
     Claude Code user who shares a hooks setup for it, X post, 2026-11-27 — https://x.com/0xarcos/status/2126356728316895387
