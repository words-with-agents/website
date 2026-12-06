---
title: Progressive disclosure
description: Give agents the least they need for the next decision plus an exact pointer to the rest. Covers the two ways to load the rest, where the first layer fails, seven design rules, when to load up front, and how to check that it works.
---

```mermaid
flowchart TD
  subgraph always["Always in context"]
    first["First layer, a name and a line or two"]
  end

  work["The agent's work"]

  subgraph triggered["Loaded when triggered"]
    body["The body, full instructions or report"]
    diag["A diagnostic, what failed and the fix"]
  end

  subgraph detailBand["Loaded only if needed"]
    detail["The detail, reference files or rule page"]
  end

  first -->|"the agent picks it"| body
  work -->|"a check fails"| diag
  body -->|"follows a path"| detail
  diag -->|"follows the link"| detail
```

*An agent's context grows one layer at a time. The first layer stays small and always loads, deeper layers arrive only when the agent picks them or when a check fails, and most of the material behind those pointers never loads.*

Progressive disclosure gives an agent the least it needs for its next decision, plus an exact pointer to the rest.

The industry already builds this way. Skills start with a name and description and load the full instructions only on demand. [Codex](https://learn.chatgpt.com/docs/build-skills) uses the term directly: "Skills use progressive disclosure to manage context efficiently. ChatGPT and Codex start with each skill's name and description, then load the full SKILL.md instructions when they decide to use that skill." Anthropic's [Agent Skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) follows the same three-level split from metadata to body to extra files. Tool APIs do the same. [Anthropic tool search](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool) defers tool definitions until a search finds them, and the [MCP client best practices](https://modelcontextprotocol.io/docs/2026-07-28/develop/clients/client-best-practices) call it "progressive discovery". The name itself predates agents. Jakob Nielsen [defined it for interfaces in 2006](https://www.nngroup.com/articles/progressive-disclosure/) as a pattern that "defers advanced or rarely used features to a secondary screen, making applications easier to learn and less error-prone."

We apply the same pattern beyond skills and tools, across CLI reports in [readerly](https://readerly.loadsheet.dev/guide/agents) and [is-mcp-ok](https://ismcpok.dev/docs/guide/agents), diagnostics in [Vite Doctor](https://vite-doctor.onmax.me), grouped skills behind one router in [skill packs](./skill-packs.md), docs indexes, and [hosted instructions](./hosted-instructions.md). Our rule of thumb is to load the minimum up front and write that minimum for the agent, not a person. A skill's description sits in context where a person never sees it, and a CLI's compact report goes to the agent while a person at a terminal gets normal output. What follows covers the two ways to load the rest, where the pattern fails, seven rules for designing it, when to load up front instead, and how to check that it works.

## Two ways to load the rest

Once the first layer is small, everything else has to arrive either up front or lazily.

**Up front** puts material into context on every session, whether the task needs it or not. `AGENTS.md`, `CLAUDE.md`, and always-on rules work this way. You pay context on every task, and you remove a decision so the agent cannot miss it. [The evidence section below](#up-front-or-lazy-what-the-evidence-says) covers when that trade is worth making.

**Lazily** loads material only when something triggers it. Two triggers do that job:

- **The agent picks it.** The first layer names an option and the agent opens it. In [Skill packs](./skill-packs.md), one visible router covers an area such as UI while hidden children load one at a time by file path only after the router fires. In the pack measured there, 19 children's descriptions totaling 2,944 characters leave the listing, and one 426-character router description stays.
- **A failure delivers it.** Nothing loads until a check catches a problem, and then a diagnostic arrives with what broke and how to fix it. [Vite Doctor](https://vite-doctor.onmax.me) runs static analysis over Nuxt, Vue, Nitro, and Vite projects this way. Code that follows a rule produces no diagnostic, so the rule never enters context. When a rule such as `nuxt/fetch/no-raw-fetch-in-setup` fails for a detected coding agent, Vite Doctor returns a compact report with the message, inline remediation, relative location, a Diagnostic Reference URL, and command templates to explain a code, verify one rule, or rerun in full. Its agent guidance treats the inline remediation as the first layer for routine fixes, while the reference page or `vite-doctor explain <code>` holds why it matters, the recommended replacement, and a before/after example.

Putting "do not call raw `fetch` in setup" in `AGENTS.md` spends context on every session, even sessions that never touch setup code. As a Vite Doctor rule, it costs nothing until the agent breaks it. Our manifesto draws the same line between explicit knowledge an agent looks up and implicit knowledge that arrives as a side effect of checking its work. Neither loads on every session, and once a check enforces a rule, you can delete the always-loaded line that repeated it. Our inference from this split is that failure-triggered loading only covers what a check can detect and arrives after the mistake, so it fits verifiable rules rather than goals, tone, or taste.

| How it loads | What triggers it | Example | What it costs |
| --- | --- | --- | --- |
| Up front | Nothing, always present | An index in `AGENTS.md` | Context on every task |
| Lazily, by choice | The agent picks it from the first layer | A skill's body or a pack's child | Nothing until picked; lost if the agent never picks it |
| Lazily, on failure | A check finds a problem | A Vite Doctor diagnostic | Nothing until something breaks; one round trip after the mistake |

## Where it fails: the first layer

The agent decides from the first layer alone. If the first layer does not make the agent take the next step, the rest never loads. Nothing errors and nothing warns you. The agent answers without it.

Take a skill pack whose router has a one-line description. Ask the agent for a colour palette, and if it does not connect that prompt to that single line, it answers with no skill at all. The palette skill was there the whole time. In [Skill packs](./skill-packs.md), a one-line router description failed to fire at all on a palette prompt, a component API prompt, and a form prompt.

| Where | What the agent could see | What happened |
| --- | --- | --- |
| [Vercel's agent evals](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals), January 2026 | A skill with Next.js docs, listed by its description | "In 56% of eval cases, the skill was never invoked." |
| Our router test in [Skill packs](./skill-packs.md) | One router description of one line | The right child was reached 5 of 10 times; with the children's trigger words in the description, 8 of 10; with every child listed, 9 of 10 |
| [MCP issue 3430](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/3430) | Under deferred loading, bare tool names with no description of what each server is for | A commenter replayed 900 two-step trials across five models: every trial that searched called the right tool, and every failure was the model deciding from the visible list that the tool did not exist |

[MCP issue 3430](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/3430), titled "Lack of enforced Server-level routing descriptions breaks LLM tool selection under Lazy/Deferred Loading", was opened on 13 October 2026. That 900-trial replay is a commenter's synthetic test rather than a maintainer's or vendor's measurement. A maintainer closed the issue on 27 November 2026 because spec proposals must go through a working group first, not because the underlying problem was fixed.

All three failed at the same point. The search and the hidden material worked, and the first layer failed to send the agent there. That is why most of the rules below focus on the first layer and its pointer.

## The rules

1. **Lead with the verdict.** Put the answer and full counts on line 1 or in the first sentence, because agent hosts slice the middle of long output and compaction drops the tail of loaded files. [readerly](https://readerly.loadsheet.dev/guide/agents) puts the verdict on line 1 for this reason. Claude Code's [skills docs](https://code.claude.com/docs/en/skills) say "Put the key use case first", and after compaction Claude Code keeps "the first 5,000 tokens of each" skill within a combined 25,000-token budget.
2. **Put the deciding words in the first layer.** Because the agent chooses from the first layer alone, that layer must hold the trigger words. Our router test above shows how quickly hit rate climbs once those words move into the description. Anthropic's [skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) flag "Helps with documents" as a bad description. Listing overflow fails the same way. Claude Code's skills docs warn that overflow "removes the keywords Claude needs to match your request", and loadsheet flags dropped entries with its `invisible-skill` rule.
3. **Every cut names what was cut and how to get it.** A cut without a pointer is data loss. Print a count of what was held back and one exact command, path, or URL that fetches it. readerly reserves room for its footer before planning a cut and prints `hidden: 29 warn. rerun: acme lint --full, or acme lint --format json`. Anthropic's [writing tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents) advises: "If you choose to truncate responses, be sure to steer agents with helpful instructions." [Manus](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus) drops a web page from context "as long as the URL is preserved" and omits a document while its path remains available in the sandbox. Vite Doctor follows the same rule by attaching a reference URL to each diagnostic.
4. **Make the pointer usable as written.** Return stable, semantic identifiers the agent can pass back unchanged, with no secrets inside them. Anthropic's [tool definition guide](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools) recommends "semantic, stable identifiers … rather than opaque internal references". [is-mcp-ok](https://ismcpok.dev/docs/guide/agents) prints `<url>` and `<value>` in its rerun command instead of live URLs and header values, so a pointer never leaks a token. [Vercel's Markdown access](https://vercel.com/docs/agent-resources/markdown-access) adds a `.md` suffix to a docs page to give a durable Markdown URL.
5. **One hop per layer.** Each layer links straight to the detail, and detail never chains into more detail. Anthropic's authoring guide says "Keep references one level deep" because "Claude might use commands such as `head -100` to preview content rather than reading entire files." Nielsen noted the same limit for people: "In practice, designs that go beyond 2 disclosure levels typically have low usability because users often get lost when moving between the levels." [Skill packs](./skill-packs.md) stops at one level with no router of routers. By our reasoning, Nielsen's two levels and Anthropic's three agree once you count hops. Metadata to body is one hop, and body to bundled references is one hop.
6. **Size the first layer to the host's budget, and cut by priority.** The host sets the ceiling, and you decide what survives a cut. When readerly trims output, it keeps whole lines in priority order: the verdict first, `next:` lines before rows, errors before warnings, and one row per diagnostic code round-robin so 120 copies of one warning never crowd out another code.
7. **Detection sets the default, never the ceiling.** Guessing that the caller is an agent may shorten the default output, yet the agent must always be able to ask for all of it because detection is always a guess. readerly reads environment markers and lets `--full`, `--max-chars <n>`, and `--format text` override the default. is-mcp-ok honours `AI_AGENT=0` alongside those flags, and Vite Doctor gives detected agents its compact report while an explicit `--format` always wins. Anthropic's tool guide uses a `response_format` enum with `"concise"` and `"detailed"`, shrinking its example response from 206 tokens detailed to 72 concise. Vercel switches between HTML and Markdown on the `Accept` header with `Vary: Accept`.

These are the host and surface budgets behind rule 6:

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

[readerly](https://readerly.loadsheet.dev/guide/agents) is our worked example of these rules on one surface, a CLI report. It is one application of the pattern, not where the pattern started. When a CLI prints in `agent` format, the agent sees:

```text
acme check: failed. 2 errors, 1 warning in 212 files (0.8s).
error ACME001 src/app.ts:14:3 Route handler reads process.env at module scope. fix: Read it inside the handler
error ACME004 src/db.ts:3:1 Top-level await in a server entry. fix: Move the call into the plugin setup
warn ACME010 vite.config.ts:8:5 Alias shadows a workspace package
next: acme check --fix   (applies 2 safe fixes)
next: acme explain <code>   (explains one code)
```

When a report exceeds its 8,000-character budget, readerly appends a footer:

```text
hidden: 29 warn. rerun: acme lint --full, or acme lint --format json
```

Each part maps to a rule:

- Line 1 applies rule 1, placing the verdict and full counts where a middle cut cannot reach them.
- `fix:` on each row gives the least the agent needs to act without opening a reference page.
- `next:` and `hidden:` lines apply rules 3 and 4, naming what was held back with runnable commands.
- `why:` and `docs:` appear only with `--full`, applying rule 7 alongside `--max-chars <n>` and `--format text`.
- The 8,000-character cap applies rule 6, sitting below Claude Code's 30,000-character Bash limit and Codex's 10,000-token cap so readerly cuts by priority before the host slices the output.

[is-mcp-ok](https://ismcpok.dev/docs/guide/agents) uses the same shape for MCP server checks, printing the verdict on line 1, one finding per line with its fix, an 8,000-character budget, and a rerun footer with URLs and header values scrubbed.

The two blocks below are an illustration rather than a measured transcript. Without priority cutting, the host slices the middle of a noisy run and both errors vanish:

```text
warn ACME010 src/routes/a.ts:4:1 Alias shadows a workspace package
warn ACME010 src/routes/b.ts:9:1 Alias shadows a workspace package
... 38 more warnings ...
[... 14,200 characters truncated by host ...]
warn ACME010 src/routes/z.ts:12:1 Alias shadows a workspace package
```

With priority cutting, the verdict stays intact, errors move to the top, one representative warning remains, and the footer points to the rest:

```text
acme lint: failed. 2 errors, 120 warnings in 212 files (0.9s).
error ACME001 src/app.ts:14:3 Route handler reads process.env at module scope. fix: Read it inside the handler
error ACME004 src/db.ts:3:1 Top-level await in a server entry. fix: Move the call into the plugin setup
warn ACME010 src/routes/a.ts:4:1 Alias shadows a workspace package
next: acme lint --fix   (applies 2 safe fixes)
hidden: 119 warn. rerun: acme lint --full, or acme lint --format json
```

## The same pattern on every surface

These are not CLI rules. Every surface an agent reads separates a cheap first layer from the full content behind a pointer, and most of the rows below reflect existing industry work.

| Surface | First layer | Pointer | The rest | Example and source |
| --- | --- | --- | --- | --- |
| Skill | Name and description | Harness loads the body when it triggers | `SKILL.md` body, then files read by path | [Anthropic three levels](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview); [Codex skills](https://learn.chatgpt.com/docs/build-skills) |
| Skill pack | One router description | File path to the child | Hidden children | [Skill packs](./skill-packs.md) |
| Instruction file | Root `AGENTS.md` or `CLAUDE.md` | Directory nesting or rule scope | Closer files, scoped rules | [Codex root-down files](https://learn.chatgpt.com/docs/agent-configuration/agents-md); [Cursor's four rule types](https://cursor.com/docs/rules) |
| CLI | Compact report | `next:` and `rerun:` lines | `--full`, `--format json` | [readerly](https://readerly.loadsheet.dev/guide/agents), [is-mcp-ok](https://ismcpok.dev/docs/guide/agents); `gh pr list --json <fields>`, default limit 30 |
| Check | Nothing until a rule fails; then the diagnostic with its fix | The diagnostic's reference URL, or an explain command | The rule's page: why, the replacement, a before/after | [Vite Doctor](https://vite-doctor.onmax.me) |
| MCP tools | Catalog of names and descriptions | Inspect step or tool search | Full schemas, `resource_link` results | [MCP client best practices](https://modelcontextprotocol.io/docs/2026-07-28/develop/clients/client-best-practices); [Anthropic tool search](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool) |
| Docs site | Index of title, URL, one-sentence summary | Links and `related` frontmatter | Markdown copy of each page | [Vercel Markdown access](https://vercel.com/docs/agent-resources/markdown-access); [llms.txt](https://llmstxt.org/); is-mcp-ok raw Markdown pages |
| Hosted instructions | Short copied prompt | The URL | The page and pages it links to | [Hosted instructions](./hosted-instructions.md); is-mcp-ok `docs/mcp-session-prompt.md` |
| API | Concise response | Parameter or header for detail | Detailed response | `response_format` in [Writing tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents); sketch below |

**Skills and skill packs.** Most people already know progressive disclosure from skills, where Anthropic defines three levels: "~100 tokens per Skill" for metadata, "Under 5k tokens" for the body, and "None until accessed" for bundled files. When an area grows past a handful of overlapping skills, a [skill pack](./skill-packs.md) moves the split up one level behind one router.

**Hosted instructions.** A page of instructions can sit behind a short prompt that a user pastes into chat, linking to deeper pages only for steps that need them. is-mcp-ok ships `docs/mcp-session-prompt.md` this way, and [Hosted instructions](./hosted-instructions.md) covers the pattern in full.

**MCP tools and code execution.** The MCP client guide divides tool discovery into three steps: catalog, inspect, and execute. Anthropic's [tool search docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool) show what that saves. A five-server setup "can consume ~55k tokens in definitions", and tool search "typically reduces this by over 85 percent". At the far end of the same idea, Anthropic's [code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp) has a section titled "Progressive disclosure" that exposes tools as files the agent reads "on-demand, rather than reading them all up-front", which "reduces the token usage from 150,000 tokens to 2,000 tokens".

**Docs indexes and `llms.txt`.** An index stops working as a first layer once it grows too big to scan cheaply. Stripe's [`llms.txt`](https://docs.stripe.com/llms.txt) is 99,265 bytes and 749 lines. Our position is to publish a small index and link to it from every Markdown page, following Vercel's advice to "Publish an index that lists each page's title, URL, and a one-sentence summary … link to it from every Markdown response." That routes an agent already on the site, though you should not count on anything fetching `llms.txt` unprompted. Google's John Mueller [said](https://www.searchenginejournal.com/google-says-llms-txt-comparable-to-keywords-meta-tag/544804/): "To me, it's comparable to the keywords meta tag – this is what a site-owner claims their site is about".

**API sketch.** We have not built an agent-aware HTTP API, so this is a sketch. Rather than a list call that returns every field of 200 records, a compact default can return summary rows and exact pointers to the rest:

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

Detection can pick this compact shape by default, while `?fields=all` or a header still returns the full record in line with rule 7.

## Up front or lazy: what the evidence says

The choice in [Two ways to load the rest](#two-ways-to-load-the-rest) is not settled in favour of lazy loading. In January 2026, Vercel [ran evals](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals) on Next.js 16 APIs that were absent from model training data:

| Setup | Pass rate |
| --- | --- |
| No docs | 53% |
| Docs as a skill | 53% |
| Skill with explicit instructions | 79% |
| 8 KB docs index in `AGENTS.md` | 100% |

That 56% non-invocation rate explains why the skill row matched the no-docs row. Vercel bounds its own conclusion: "Skills work better for vertical, action-specific workflows that users explicitly trigger."

[Evaluating AGENTS.md](https://arxiv.org/abs/2602.11988) by Gloaguen et al. found the opposite effect for general repository files. Context files "do not generally improve task success rates, while increasing inference cost by over 20% on average". Repository overviews did not help, while context files helped when they recorded non-standard practices.

Reading both studies together leads us to one inference. Stay lazy by default, with a single exception: put in always-loaded context only what every task needs and the model cannot guess. Vercel's index held new API facts the model could not derive, whereas the paper's overviews repeated structure the model could read on disk. Notice too that Vercel's winning setup was an 8 KB index with pointers rather than the full docs inline. It was still progressive disclosure, with the first layer placed where it could not be skipped.

Keep always-loaded files short. Claude Code's [best practices](https://code.claude.com/docs/en/best-practices) point out that "every line in it takes a little of Claude's attention on every task", and a rule with no exceptions "belongs in a hook". Tied back to the failure trigger above, let a check deliver any rule a tool can verify instead of keeping it in an always-loaded file.

The same trade-off appears inside a skill bundle. Anthropic's [engineering post](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) notes that "the amount of context that can be bundled into a skill is effectively unbounded", while Claude Code keeps only "the first 5,000 tokens of each" skill after compaction. A bundle can be any size on disk, yet only the top of the body survives compaction, so write the opening to stand on its own.

## When not to disclose progressively

Small things should stay flat. Below known thresholds, hiding detail adds a decision and saves nothing.

- **Fewer than 10 tools.** Anthropic's [tool search docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool) advise standard tool calling below 10 tools. Selection accuracy "degrades once you exceed 30–50 available tools", so keep the 3 to 5 most-used tools loaded and turn on tool search from 10 tools up.
- **When changing tools breaks the prompt cache.** MCP [client best practices](https://modelcontextprotocol.io/docs/2026-07-28/develop/clients/client-best-practices) warn that changing the tool list mid-session breaks the prompt cache, and "the resulting miss can cost more tokens than the definitions you removed."
- **When you cannot maintain a search layer.** As [Cloudflare's Code Mode post](https://blog.cloudflare.com/code-mode-mcp/) argues, a search function cuts context use at the price of another component to maintain and evaluate.
- **Fewer than about five overlapping skills.** [Skill packs](./skill-packs.md) puts the line at about five skills answering to the same words.
- **Output that already fits the budget.** If the full report fits under the cap, print all of it.

## Check that it works

Test the first layer instead of assuming it works.

- **Does the first layer route?** Run the router test in [Skill packs](./skill-packs.md): ten prompts that should trigger and three that should not, run twice. Pass is 9 of 10 hits and 0 of 3 false fires.
- **Is the first layer seen, and is the rest used?** Inspect session transcripts with loadsheet. Its rules flag `dead-skill` when a skill never runs, `manual-only` when it never triggers on its own, and `invisible-skill` when listing overflow stripped its description.
- **Does the pointer survive the cut?** Force a tight budget such as `--max-chars 600` and confirm that the verdict stays on line 1 and the footer still prints a command that returns the rest.
- **Does the failure deliver the knowledge?** This check is our own suggestion rather than a sourced practice. Break a rule on purpose and read what the agent gets. It should state what failed, where it failed, and the fix, and its URL or explain command should resolve to a page that says more.

Published guidance disagrees on description length because each surface sets a different cap. Claude Code allows 1,536 characters per entry, Codex caps the whole listing at 2% of context or 8,000 characters, and Anthropic's skill guide favours concise descriptions while its tool guide asks for several sentences. Spend the length your surface allows on trigger words, put the main use case first, and let the test decide.

## What would change this advice

- **Models that invoke relevant skills nearly every time.** Better routing would shift more material to lazy loading. Skill Roulette, a registered report at arXiv `2611.23266` with no results yet, is built to test that.
- **Long context without measurable rot, or cheap caching of big prompts.** Loading more up front would win more often.
- **A second independent eval repeating Vercel's result.** One benchmark on one framework release is a warning, not a law. A replication would widen the always-loaded exception.

## Other names, and credits

| Name | Where it is used |
| --- | --- |
| Progressive disclosure | Anthropic ([skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview), [code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp)) and [Codex skills](https://learn.chatgpt.com/docs/build-skills) |
| Progressive discovery | [MCP client best practices](https://modelcontextprotocol.io/docs/2026-07-28/develop/clients/client-best-practices), for tool definitions |
| Just-in-time context, lightweight identifiers | Anthropic, [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) |
| Deferred loading, tool search | Anthropic and OpenAI tool APIs (`defer_loading`) |
| Passive context | [Vercel](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals), as the opposite of lazy loading |

Jakob Nielsen named the pattern for interface design in his [2006 NN/g article](https://www.nngroup.com/articles/progressive-disclosure/). The agent form comes from the vendors above, and our tools apply it. The term "pack router" comes from [skill-pack-manager](https://github.com/YogevBokobza/skill-pack-manager), as credited in [Skill packs](./skill-packs.md).

Further reading: Anthropic's [Agent Skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) and [Writing tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents). Related guides: [Skill packs](./skill-packs.md) and [Hosted instructions](./hosted-instructions.md).
