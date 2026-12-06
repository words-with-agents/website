---
title: Progressive disclosure
description: Give an agent the least it needs first, plus a pointer to the rest. The rules, how skills, tools, CLIs, docs and APIs apply them, and how to check that the pointer gets followed.
---

Progressive disclosure means an agent gets the least it needs first, plus a pointer to the rest. A skill shows its description and loads its body only when it is used. A CLI prints a verdict and the command that prints everything. A docs page links to deeper pages instead of including them. Every piece of context costs attention on every turn, so whatever is not needed now waits behind a pointer the agent can follow.

The term comes from interface design. Jakob Nielsen [described it in 2006](https://www.nngroup.com/articles/progressive-disclosure/) as deferring "advanced or rarely used features to a secondary screen". Agents get the same idea with a different reader. A person sees the hidden part as a button, but an agent sees only the words that point to it. So with agents, the pointer is part of the content you write.

## The rules

1. **The first layer is a menu.** It names each thing and says when to use it, and holds nothing else. The agent loads a body only once it has picked one.
2. **Write the first layer as a router.** The agent decides from it alone whether to load the rest. Say what the thing does and when to use it, and put the words people type first. If the description doesn't match, the body never loads, and nothing tells you.
3. **Every cut says how to get the rest.** When output is shortened, the last line says what was left out and gives the exact command, flag or URL that returns it. Without that line, the agent can't tell that anything was left out.
4. **Most important first.** Hosts cut long output in the middle or at the end. Put the verdict on line 1, errors before warnings, and one example of each kind before repeats. Then a cut removes only what matters least.
5. **One hop, and the pointer says what is behind it.** Reference files sit one level below the entry point, never in a chain. A link or path says what it leads to, such as `references/forms.md: filling PDF forms`. A bare "see more" doesn't tell the agent whether to follow it.
6. **Point with stable addresses.** Use paths, URLs, commands and slugs, not internal IDs that only make sense in one session. With a stable address, the agent can drop the content and fetch it again later.
7. **Don't hide what every task needs.** A fact every task uses goes in the always-loaded layer, such as `AGENTS.md`. A rule that must never be skipped goes in a hook or a check. A pointer suits what only some tasks need.
8. **Defer only past a threshold.** A handful of tools or skills can all load up front. Defer once their definitions take a real share of the context, and measure that share first.
9. **Give agents a smaller default, never a smaller ceiling.** When you detect an agent, a shorter answer is a good default. The agent must still be able to ask for the full one with a flag, a header or a URL.
10. **Measure whether the pointer is followed.** Size is easy to measure, but what matters is whether the agent loads the next layer when it should. Count invocations and outcomes, not only tokens.

## The layers, and who applies them

The pattern has the same three parts everywhere: a first layer that always loads, a pointer, and the full content.

| Where | Always loaded | Pointer | Loaded on demand |
| --- | --- | --- | --- |
| Skills | Name and description | The skill tool, or a file path | `SKILL.md` body, then reference files and scripts |
| Instruction files | Root `AGENTS.md` | The directory the agent works in | `AGENTS.md` files closer to the edited file |
| Tools and MCP | A tool catalog or a search tool | A tool name | Full schema, then the call's result |
| CLI output | Verdict and top findings | `next:` and `hidden:` lines with commands | `--full`, `--format json`, `explain <code>` |
| Docs and hosted pages | `llms.txt` or an index page | Links with a one-line summary | Each page as Markdown |
| APIs | A short answer for an agent | A parameter, header or link in the answer | The full answer |

### Skills

Anthropic's [Agent Skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) names three levels. Metadata is "~100 tokens per Skill" and always loaded. The body is "Under 5k tokens" and loads when the skill triggers. Bundled files cost "None until accessed". The [authoring guide](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) sets the limits: keep the `SKILL.md` body under 500 lines, keep references one level deep, and give any file over 100 lines a table of contents. It gives a reason for the one-level rule: "Claude might use commands such as `head -100` to preview content rather than reading entire files."

Codex [works the same way](https://learn.chatgpt.com/docs/build-skills): "ChatGPT and Codex start with each skill's name and description, then load the full SKILL.md instructions when they decide to use that skill."

The first layer has a budget, and overflowing it breaks rule 2:

| Harness | Listing budget | When it overflows |
| --- | --- | --- |
| Claude Code | 1% of the context window; each entry capped at 1,536 characters | Drops descriptions of the least-used skills, "which removes the keywords Claude needs to match your request" |
| Codex | 2% of the context window, or 8,000 characters when unknown | Shortens descriptions first, then may omit skills and warn |

Sources: [Claude Code skills](https://code.claude.com/docs/en/skills), [Codex skills](https://learn.chatgpt.com/docs/build-skills).

A skill pack moves the same idea up one level: one visible router per area, with the skills it hides behind it. [Skill packs](./skill-packs.md) covers how to build one and test its router.

### Tools and MCP

Tool definitions are the first layer of an MCP server, and they add up quickly. Anthropic's [tool search docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool) say a typical five-server setup "can consume ~55k tokens in definitions". They also say selection accuracy "degrades once you exceed 30–50 available tools". Their advice is to use tool search with 10 or more tools and to keep the 3–5 most-used tools always loaded. Below 10 tools, standard calling is better.

The MCP [client best practices](https://modelcontextprotocol.io/docs/2026-07-28/develop/clients/client-best-practices) call this "progressive discovery". It has three layers: catalog, inspect, execute. The page suggests a threshold of "1%-5%" of the context window before deferring, and warns that changing the tool list breaks the prompt cache: "the resulting miss can cost more tokens than the definitions you removed." Deferring tools has a cost of its own, which is why rule 8 asks you to measure first.

Anthropic's [code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp) post goes furthest. It presents tools as files that the agent reads "on-demand, rather than reading them all up-front", and reports a drop "from 150,000 tokens to 2,000 tokens".

Tool results follow the same rules. [Writing tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents) suggests a `response_format` parameter with `"concise"` and `"detailed"` values. In its example the detailed answer took 206 tokens and the concise one 72. On cuts it says: "If you choose to truncate responses, be sure to steer agents with helpful instructions." That is rule 3. Claude Code also caps tool responses at 25,000 tokens by default, so a tool that doesn't cut its own output gets cut by the host.

### CLI output: readerly and is-mcp-ok

[readerly](https://readerly.loadsheet.dev/guide/agents) prints an `agent` format when a coding agent runs the command:

```text
acme check: failed. 2 errors, 1 warning in 212 files (0.8s).
error ACME001 src/app.ts:14:3 Route handler reads process.env at module scope. fix: Read it inside the handler
error ACME004 src/db.ts:3:1 Top-level await in a server entry. fix: Move the call into the plugin setup
warn ACME010 vite.config.ts:8:5 Alias shadows a workspace package
next: acme check --fix   (applies 2 safe fixes)
next: acme explain <code>   (explains one code)
```

When the report goes over its 8,000-character budget, the last line names what was hidden and how to get it:

```text
hidden: 29 warn. rerun: acme lint --full, or acme lint --format json
```

Each line applies one of the rules:

- **Rule 4.** Line 1 always holds the full counts, because hosts cut the middle of long output. Errors come before warnings, and rows fill round-robin by code, so 120 copies of one warning never push out a different one.
- **Rule 3.** The `hidden:` line is the way back. readerly reserves space for it before it plans the cut.
- **Rule 5.** `why:` and `docs:` appear only with `--full`. `next:` lines survive a tight budget before rows do, so the next step is never cut.
- **Rule 9.** `--full`, `--max-chars <n>` and `--format text` all give the agent more.

The 8,000-character budget sits below Claude Code's 30,000-character Bash limit and Codex's 10,000-token cap, so readerly makes the cut itself before a host does.

[is-mcp-ok](https://ismcpok.dev/docs/guide/agents) uses the same shape. It puts the verdict on line 1 and one finding per line with its fix, in at most 8,000 characters. When findings don't fit, its last line counts what was cut and gives the command that prints all of it. The rerun command never holds a token: each URL reads `<url>` and each header value reads `<value>`. A pointer can leak secrets, so check what yours contains.

### Docs and hosted pages

Vercel serves [every docs page in two representations](https://vercel.com/docs/agent-resources/markdown-access). The same URL returns HTML or Markdown depending on the `Accept` header, a `.md` suffix gives a URL that always returns Markdown, and the frontmatter lists up to five related pages and the CLI command that searches the docs. Their advice for anyone publishing docs is to "publish an index that lists each page's title, URL, and a one-sentence summary … link to it from every Markdown response." That index is the first layer, each summary is a pointer that says what is behind it (rule 5), and the page itself is the full layer.

[llms.txt](https://llmstxt.org/) proposes the same index for a whole site: a title, a one-paragraph summary, then lists of links with notes. Few agents fetch it on their own. Google's John Mueller [compared it](https://www.searchenginejournal.com/google-says-llms-txt-comparable-to-keywords-meta-tag/544804/) to the keywords meta tag. It still works as a page you point an agent to, and the Markdown copy of each page is what saves tokens. is-mcp-ok's docs have both: every page has a raw Markdown copy, and `/llms.txt` lists them all.

A hosted instruction page is a docs page written for an agent. The user copies a short prompt with one URL, and the page links to deeper pages only for the steps that need them. [Hosted instructions](./hosted-instructions.md) covers how to write one.

### APIs

The same rule applies to an API that can tell an agent from a person. An agent gets a shorter default, such as Markdown instead of HTML, fewer fields, or the verdict without the evidence. The answer then says how to get the rest. Vercel uses the `Accept` header for this. For CLIs, readerly reads the variables agent hosts set, such as `CLAUDECODE` or `AI_AGENT`, and lets a flag override them. An HTTP API sees only the request, so it has the `Accept` header, the user agent, or a parameter the caller sets.

Treat detection as a guess. An agent that the API doesn't recognise should still get a working answer, and a recognised one should still be able to ask for everything (rule 9). Never use detection to keep data from someone who should see it. It only decides what to show first.

## The counter-example: hiding what every task needs

In January 2026 Vercel [published an eval](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals) on Next.js 16 APIs, which the models had not seen in training:

| Setup | Pass rate |
| --- | --- |
| No docs | 53% |
| The docs as a skill | 53% |
| The skill, plus an instruction to use it | 79% |
| An 8 KB docs index in `AGENTS.md` | 100% |

"In 56% of eval cases, the skill was never invoked." The pointer was there, and the agent didn't follow it. Their conclusion was "What if we removed the decision entirely?" They also limit it: "Skills work better for vertical, action-specific workflows that users explicitly trigger."

The opposite result comes from [Evaluating AGENTS.md](https://arxiv.org/abs/2602.11988), a paper by Gloaguen et al. Context files "do not generally improve task success rates, while increasing inference cost by over 20% on average", and repository overviews were not helpful. The two results don't conflict. Vercel's index held APIs the model could not know. The overviews in the paper repeated what the model could find by reading the repository. This is rule 7: put in the always-loaded layer what every task needs and the model can't guess, and nothing else. For a rule that must never be skipped, Claude Code's [best practices](https://code.claude.com/docs/en/best-practices) say it "belongs in a hook".

## When not to use it

- **Few items.** With fewer than about 10 tools or skills, load them all. A search step costs a turn, and a changing list breaks the prompt cache.
- **Every task needs it.** If every task uses it, put it in the always-loaded layer. A pointer that is always followed costs a turn and saves nothing.
- **A rule with no exceptions.** Enforce it with a hook, a check or a lint rule. A description only makes it likely that the agent loads the rule.
- **Two levels deep or more.** One hop is the limit. Nielsen found that designs past two levels "typically have low usability", and an agent skims a chained file with `head` and misses the end.

## How to check it

A cut is easy to see, but a pointer the agent never followed leaves nothing in the output. Test each layer the way it fails:

| Layer | Check | Pass |
| --- | --- | --- |
| A skill or router description | Ten real prompts that should load it and three that should not, each in a fresh session, run twice. [Skill packs](./skill-packs.md#the-risk-and-the-router-test) has the full test. | 9 of 10 load it, 0 of 3 false loads |
| The listing budget | Total listing size against the harness budget. `loadsheet` reports it per skill from session transcripts. | No description dropped or shortened |
| CLI output | Run the command with a budget far below the output, such as `--max-chars 600`. | Line 1 holds the full counts, the last line has a working rerun command, and that rerun prints everything |
| A tool or API answer | Make the call as an agent with the default, then follow the pointer in the answer. | The pointer returns the rest without a guessed parameter |
| A hosted page | Fetch it with `Accept: text/markdown` and at its `.md` URL. Then follow each link from the index. | Every link resolves and says what is behind it |
| Anything always loaded | Remove it and run your evals again. | It goes back in only if the pass rate drops |

## Names for the same idea

Different vendors use different words for this pattern. Search with each of them:

| Name | Used by |
| --- | --- |
| Progressive disclosure | Anthropic (skills, context engineering, code execution), OpenAI (Codex skills) |
| Progressive discovery | MCP client best practices, for tool definitions |
| Just-in-time context, lightweight identifiers | Anthropic, [Effective context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) |
| Deferred loading, tool search | Anthropic and OpenAI APIs (`defer_loading`) |
| Passive context | Vercel, as the opposite of skills |
| Select (with write, compress, isolate) | LangChain |
| Restorable compression | [Manus](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus): "a web page can be dropped from the context as long as the URL is preserved" |

## Related guides

- [Hosted instructions](./hosted-instructions.md): a short prompt that points to a page of instructions at a URL.
- [Skill packs](./skill-packs.md): one visible skill per area, with the skills it hides.
