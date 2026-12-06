---
title: Progressive disclosure
description: Give an agent the least it needs for its next decision, plus an exact pointer to the rest. The rules, readerly's agent report as the model, the same pattern on every surface, when to load up front instead, and how to check it.
---

Progressive disclosure gives an agent the least it needs for its next decision, plus an exact pointer to the rest. Everything we ship uses this pattern: a skill shows a short description before its body, a CLI prints a verdict and the command for the rest, a docs site serves an index before full pages, and an API returns a compact shape before the full payload.

The term comes from interface design. In 2006, Jakob Nielsen [defined it](https://www.nngroup.com/articles/progressive-disclosure/) as a pattern that "defers advanced or rarely used features to a secondary screen, making applications easier to learn and less error-prone." For an agent, the cost is sharper than it is for a person. Every turn pays for everything sitting in context, and hosts cut whatever runs past their limit. Anthropic's [tool search docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool) note that a five-server MCP setup "can consume ~55k tokens in definitions" before the first user prompt arrives.

Saving tokens is the documented half. The part that breaks in practice is the first layer. When the first layer fails to tell the agent to take the next step, the hidden material never loads and nothing warns you. Three independent results show the same failure. In Vercel's agent evals, agents skipped the skill in 56% of cases. In our own skill-pack test, a one-line router reached the right child 5 of 10 times. And MCP issue #3430 reports agents misrouting when lazy loading leaves only bare tool names at the top level. This guide is about getting the first layer and its pointer right.

## The rules

1. **Lead with the verdict.** Put the answer and the full counts on line 1 or in the first sentence. Agent hosts cut the middle of long output, and compaction drops the tail of loaded files. [readerly](https://readerly.loadsheet.dev/guide/agents) puts the verdict on line 1 for this reason. Claude Code's [skills docs](https://code.claude.com/docs/en/skills) advise "Put the key use case first", and note that after compaction Claude Code keeps "the first 5,000 tokens of each" skill within a combined 25,000-token budget.
2. **Put the deciding words in the first layer.** The agent chooses the next layer from the first one alone, so the first layer has to hold the triggers. In our [Skill packs](./skill-packs.md) router test, picking the right child climbed from 5 of 10 to 8 of 10 once we copied the children's trigger words into the router description, and to 9 of 10 once we listed every child. Anthropic's [skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) give "Helps with documents" as an example of a bad description because it carries no trigger words. Listing overflow fails the same way. Claude Code's skills docs warn that overflow "removes the keywords Claude needs to match your request", and `loadsheet` flags those stripped entries with its `invisible-skill` rule.
3. **Every cut names what was cut and how to get it.** A cut without a pointer is data loss. Print a count of what you held back and one exact command, path, or URL that fetches it. readerly reserves room for its footer before it plans a cut, printing `hidden: 29 warn. rerun: acme lint --full, or acme lint --format json`. Anthropic's [writing tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents) puts it directly: "If you choose to truncate responses, be sure to steer agents with helpful instructions." [Manus](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus) uses the same rule for web pages, dropping a page from context "as long as the URL is preserved" and dropping a file while its path remains in the sandbox.
4. **Make the pointer usable as written.** Use stable, semantic identifiers the agent can pass back unchanged, and keep secrets out of them. Anthropic's [tool definition guide](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools) recommends "semantic, stable identifiers ... rather than opaque internal references". [is-mcp-ok](https://ismcpok.dev/docs/guide/agents) prints `<url>` and `<value>` in its rerun command instead of live URLs and header tokens so a pointer never leaks credentials. On the web, [Vercel's Markdown access](https://vercel.com/docs/agent-resources/markdown-access) appends `.md` to any docs page to give agents a durable URL they can fetch again later.
5. **One hop per layer.** Each layer links straight to the detail, and detail does not chain into more detail. Anthropic's authoring guide says "Keep references one level deep" because "Claude might use commands such as `head -100` to preview content rather than reading entire files." Jakob Nielsen observed the same drop-off for people: "In practice, designs that go beyond 2 disclosure levels typically have low usability because users often get lost when moving between the levels." [Skill packs](./skill-packs.md) stops at one level too, with no router of routers. Nielsen's two levels and Anthropic's three agree once you count hops. Metadata points to the body in one hop, and the body points to bundled references in one hop, with no chaining beyond that.
6. **Size the first layer to the host's budget, and cut by priority.** The host sets the ceiling, and you decide what survives a cut instead of keeping whatever printed first. When readerly trims output, it keeps whole lines in priority order: the verdict first, then `next:` lines before rows, errors before warnings, and one row per diagnostic code round-robin so 120 copies of one warning never crowd out another code.
7. **Detection sets the default, never the ceiling.** Guessing that the caller is an agent may shorten the default answer, but the agent must always be able to ask for all of it. Detection is always a guess, whether it checks environment markers, headers, or user agents. readerly reads environment markers and lets `--full`, `--max-chars <n>`, and `--format text` override the default. is-mcp-ok honors `AI_AGENT=0` alongside those flags. Anthropic's tool guide uses a `response_format` enum with `"concise"` and `"detailed"`, cutting an example response from 206 tokens to 72 while leaving the detailed answer one parameter away. Vercel switches between HTML and Markdown with the `Accept` header and `Vary: Accept`.

The budgets behind rule 6, verified against their docs unless noted:

| Host or surface | Budget | Source |
| --- | --- | --- |
| Claude Code skill listing | 1% of context window; 1,536 characters per entry | [Claude Code skills](https://code.claude.com/docs/en/skills) |
| Codex skill listing | 2% of context window, or 8,000 characters when unknown | [Codex skills](https://learn.chatgpt.com/docs/build-skills) |
| Skill metadata and body | ~100 tokens for metadata; under 5k tokens and 500 lines for body | [Anthropic skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview), [best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) |
| Claude Code tool response | 25,000 tokens by default | [Writing tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents) |
| Claude Code Bash output and Codex | 30,000 characters for Claude Code; 10,000 tokens for Codex | [readerly docs](https://readerly.loadsheet.dev/guide/agents) |
| readerly and is-mcp-ok report | 8,000 characters | [readerly](https://readerly.loadsheet.dev/guide/agents), [is-mcp-ok](https://ismcpok.dev/docs/guide/agents) |
| MCP tool definitions | 1% to 5% of context window | [MCP client best practices](https://modelcontextprotocol.io/docs/2026-07-28/develop/clients/client-best-practices) |
| Codex `AGENTS.md` | 32 KiB, unverified | [Codex AGENTS.md docs](https://learn.chatgpt.com/docs/agent-configuration/agents-md) |

## The model: readerly's `agent` format

When a coding agent runs a command that uses [readerly](https://readerly.loadsheet.dev/guide/agents), it gets the `agent` format:

```text
acme check: failed. 2 errors, 1 warning in 212 files (0.8s).
error ACME001 src/app.ts:14:3 Route handler reads process.env at module scope. fix: Read it inside the handler
error ACME004 src/db.ts:3:1 Top-level await in a server entry. fix: Move the call into the plugin setup
warn ACME010 vite.config.ts:8:5 Alias shadows a workspace package
next: acme check --fix   (applies 2 safe fixes)
next: acme explain <code>   (explains one code)
```

When the report exceeds its 8,000-character budget, the last line counts what was omitted and prints the exact command for the full list:

```text
hidden: 29 warn. rerun: acme lint --full, or acme lint --format json
```

Every part maps to a rule above:

- Line 1 carries rule 1, putting the verdict and full counts where a middle cut cannot touch them.
- `fix:` on each row gives the least the agent needs to act without opening a reference page.
- `next:` and `hidden:` lines carry rules 3 and 4, naming what was held back and giving runnable commands to continue.
- `why:` and `docs:` stay hidden until the agent passes `--full`, carrying rule 7 alongside `--max-chars <n>` and `--format text`.
- The 8,000-character cap carries rule 6, staying well under Claude Code's 30,000-character Bash limit and Codex's 10,000-token cap so readerly cuts by priority before the host slices the output.

[is-mcp-ok](https://ismcpok.dev/docs/guide/agents) uses the exact same shape for MCP server checks, putting the verdict on line 1, one finding per line with its fix, an 8,000-character budget, and a scrubbed rerun footer.

Here is an illustration of the same lint run before and after, not a measured transcript. Without priority cutting, 120 copies of one warning fill the output until the host slices the middle, wiping out both errors silently:

```text
warn ACME010 src/routes/a.ts:4:1 Alias shadows a workspace package
warn ACME010 src/routes/b.ts:9:1 Alias shadows a workspace package
... 38 more warnings ...
[... 14,200 characters truncated by host ...]
warn ACME010 src/routes/z.ts:12:1 Alias shadows a workspace package
```

With the readerly shape, the verdict stays intact, both errors come first, one representative warning survives, and the footer points straight to the rest:

```text
acme lint: failed. 2 errors, 120 warnings in 212 files (0.9s).
error ACME001 src/app.ts:14:3 Route handler reads process.env at module scope. fix: Read it inside the handler
error ACME004 src/db.ts:3:1 Top-level await in a server entry. fix: Move the call into the plugin setup
warn ACME010 src/routes/a.ts:4:1 Alias shadows a workspace package
next: acme lint --fix   (applies 2 safe fixes)
hidden: 119 warn. rerun: acme lint --full, or acme lint --format json
```

## The same pattern on every surface

These rules are not CLI rules. Every surface an agent reads splits a cheap first layer from the full content behind a pointer.

| Surface | First layer | Pointer | The rest | Example and source |
| --- | --- | --- | --- | --- |
| Skill | Name and description | Harness loads the body when it triggers | `SKILL.md` body, then files read by path | [Anthropic three levels](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview); [Codex skills](https://learn.chatgpt.com/docs/build-skills) |
| Skill pack | One router description | File path to the child | Hidden children | [Skill packs](./skill-packs.md) |
| Instruction file | Root `AGENTS.md` or `CLAUDE.md` | Directory nesting or rule scope | Closer files, scoped rules | Codex root-down files; Cursor's four rule types |
| CLI | Compact report | `next:` and `rerun:` lines | `--full`, `--format json` | [readerly](https://readerly.loadsheet.dev/guide/agents), [is-mcp-ok](https://ismcpok.dev/docs/guide/agents); `gh pr list --json <fields>`, default limit 30 |
| MCP tools | Catalog of names and descriptions | Inspect step or tool search | Full schemas, `resource_link` results | [MCP client best practices](https://modelcontextprotocol.io/docs/2026-07-28/develop/clients/client-best-practices); [Anthropic tool search](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool) |
| Docs site | Index of title, URL, one-sentence summary | Links and `related` frontmatter | Markdown copy of each page | [Vercel Markdown access](https://vercel.com/docs/agent-resources/markdown-access); [llms.txt](https://llmstxt.org/); is-mcp-ok raw Markdown pages |
| Hosted instructions | Short copied prompt | The URL | The page and pages it links to | [Hosted instructions](./hosted-instructions.md); is-mcp-ok `docs/mcp-session-prompt.md` |
| API | Concise response | Parameter or header for detail | Detailed response | `response_format` in [Writing tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents); sketch below |

**Skills and skill packs.** Codex states the skill contract in the exact words of this guide: "Skills use progressive disclosure to manage context efficiently. ChatGPT and Codex start with each skill's name and description, then load the full SKILL.md instructions when they decide to use that skill." When an area grows past a handful of overlapping skills, a skill pack moves that split up one level behind one router; see [Skill packs](./skill-packs.md).

**Hosted instructions.** A hosted instruction page sits behind a short prompt the user pastes into chat, and links out to deeper pages only for steps that need them. is-mcp-ok ships `docs/mcp-session-prompt.md` this way so an agent can record a session without pasting a full manual into the thread. [Hosted instructions](./hosted-instructions.md) covers how to structure and host those pages.

**MCP tools and code execution.** MCP's client guide splits tool discovery into three steps: catalog, inspect, execute. On multi-server setups that burn tens of thousands of tokens on tool definitions, Anthropic's tool search "typically reduces this by over 85 percent". At the far end of the same idea, Anthropic's [code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp) exposes tools as files the agent reads "on-demand, rather than reading them all up-front", dropping token usage from 150,000 tokens to 2,000 tokens.

**Docs indexes and `llms.txt`.** An index fails as a first layer once it gets too big to scan cheaply. Stripe's [`llms.txt`](https://docs.stripe.com/llms.txt) is 99,265 bytes and 749 lines, which is no longer a cheap first read. Our position on `llms.txt` is to publish a small index and link to it from every Markdown page, following Vercel's advice to "Publish an index that lists each page's title, URL, and a one-sentence summary ... link to it from every Markdown response." It works as a routing layer for an agent already on the site. Do not count on anything fetching it unprompted. Google's John Mueller [said](https://www.searchenginejournal.com/google-says-llms-txt-comparable-to-keywords-meta-tag/544804/), "To me, it's comparable to the keywords meta tag – this is what a site-owner claims their site is about".

**API sketch.** We have not built an agent-aware HTTP API yet, so treat this as a sketch rather than a shipped design. Returning every field of 200 records on a list call dumps data the agent never asked for:

```json
{
  "projects": [
    {
      "id": "proj_01",
      "slug": "acme-web",
      "status": "failed",
      "env": { "...": "40 keys" },
      "deployments": ["... 20 objects ..."]
    }
  ]
}
```

With progressive disclosure, the same endpoint returns the count, the first page with only the fields that identify a record, and the exact parameters for the rest:

```json
{
  "total": 200,
  "shown": 20,
  "projects": [
    { "id": "proj_01", "slug": "acme-web", "status": "failed" }
  ],
  "next": {
    "detail": "GET /v1/projects/acme-web?fields=all",
    "nextPage": "GET /v1/projects?page=2"
  }
}
```

Detection can choose the compact shape by default, while `?fields=all` or a header still returns the full record.

## When to load it up front

Lazy loading can lose to passive context. In January 2026, Vercel [ran evals](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals) on Next.js 16 APIs that were absent from model training data:

| Setup | Pass rate |
| --- | --- |
| No docs | 53% |
| Docs as a skill | 53% |
| Skill with explicit instructions | 79% |
| 8 KB docs index in `AGENTS.md` | 100% |

"In 56% of eval cases, the skill was never invoked." The pointer sat in context and the agent did not follow it. Vercel also set a boundary on its own claim: "Skills work better for vertical, action-specific workflows that users explicitly trigger."

The opposite result comes from [Evaluating AGENTS.md](https://arxiv.org/abs/2602.11988) by Gloaguen et al. Across their benchmarks, repository context files "do not generally improve task success rates, while increasing inference cost by over 20% on average". General repository overviews did not help; context files helped when they recorded non-standard practices.

Reading those two results together gives our sorting rule, which is our inference rather than a separate measurement. Stay lazy by default, with one exception. Put in always-loaded context only what every task needs and the model cannot guess. Vercel's index carried new API facts the model could not derive from the repo, while the paper's overviews repeated structure the model could already read on disk. Notice too that Vercel's winning setup was itself an 8 KB index with pointers, not the full docs pasted inline.

Claude Code's [best practices](https://code.claude.com/docs/en/best-practices) back up keeping always-loaded files short: "every line in it takes a little of Claude's attention on every task", and a rule with no exceptions "belongs in a hook".

The same trade-off shows up inside a skill bundle. Anthropic's [engineering post](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) notes that "the amount of context that can be bundled into a skill is effectively unbounded", while Claude Code keeps only "the first 5,000 tokens of each" skill after compaction. A bundle can be any size on disk because bundled files load on demand, but only the top of the skill body is safe across compaction. Write the opening of the body so it stands alone.

## When not to disclose progressively

Small things stay flat. Below known thresholds, hiding detail adds a decision and saves nothing.

- **Fewer than 10 tools.** Anthropic's [tool search docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool) advise standard tool calling below 10 tools. Selection accuracy "degrades once you exceed 30–50 available tools", so keep the 3 to 5 most-used tools loaded and enable tool search past 10 tools, not before.
- **When changing tools breaks the prompt cache.** MCP [client best practices](https://modelcontextprotocol.io/docs/2026-07-28/develop/clients/client-best-practices) warn that altering the active tool list mid-session busts the prompt cache, and "the resulting miss can cost more tokens than the definitions you removed."
- **When you cannot maintain a search layer.** As Cloudflare points out on tool search, adding a search function cuts context use at the price of another component you have to maintain and evaluate.
- **Fewer than about five overlapping skills.** Keep small sets flat. [Skill packs](./skill-packs.md) puts the line at roughly five skills answering to the same words.
- **Output that already fits the budget.** If the full report fits under the cap, print all of it instead of hiding lines behind a rerun command.

## Check that it works

Test the first layer instead of assuming it works. Three checks catch the ways it fails:

- **Does the first layer route?** Run the router test in [Skill packs](./skill-packs.md) and hold it to the pass bar of 9 of 10 should-trigger prompts and 0 of 3 false fires, run twice.
- **Is the first layer seen, and is the rest used?** Inspect session transcripts with `loadsheet`. Its rules flag `dead-skill` when a skill never runs, `manual-only` when it never triggers on its own, and `invisible-skill` when listing overflow stripped its description.
- **Does the pointer survive the cut?** Force a tight budget, such as `--max-chars 600`, and verify that the verdict stays on line 1 and the footer still prints a working command that returns the rest.

Published guidance disagrees on description length because every surface sets a different cap. Claude Code allows 1,536 characters per entry, Codex caps the whole listing at 2% of context or 8,000 characters, and Anthropic's skill guide favors concise descriptions while its tool guide asks for several sentences. Spend the length a surface allows on trigger words, put the main use case first, and let the test decide.

## What would change this advice

- **Models that invoke relevant skills near 100% of the time.** Better routing would shift more material to lazy loading. Skill Roulette, a registered report at arXiv `2611.23266` with no results yet, is built to test that.
- **Long context without measurable rot, or cheap caching of big prompts.** If large static prompts stop hurting accuracy and cost almost nothing to cache, loading more up front wins more often.
- **A second independent eval repeating Vercel's result.** One benchmark on one framework release is a real warning, not a general law. An independent replication would widen the always-loaded exception above.

## Other names, and credits

Vendors use different terms for the same pattern. Search under all of them:

| Name | Where it is used |
| --- | --- |
| Progressive discovery | [MCP client best practices](https://modelcontextprotocol.io/docs/2026-07-28/develop/clients/client-best-practices), for tool definitions |
| Just-in-time context, lightweight identifiers | Anthropic, [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) |
| Deferred loading, tool search | Anthropic and OpenAI tool APIs (`defer_loading`) |
| Passive context | [Vercel](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals), as the opposite of lazy loading |

Jakob Nielsen named the pattern for UI design in his [2006 NN/g article](https://www.nngroup.com/articles/progressive-disclosure/). For deeper reading on agent skills and tools, read Anthropic's [Agent Skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) and [Writing tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents).

Related guides: [Skill packs](./skill-packs.md) and [Hosted instructions](./hosted-instructions.md).
