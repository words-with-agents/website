---
navigation.group: II
title: Progressive disclosure
description: Give an agent the least it needs for its next decision plus an exact pointer to the rest. The three ways information reaches an agent, where the pattern fails, four rules, and when to load up front anyway.
---

![Two context bars for the same task. Loading everything up front fills the bar almost to the limit with seven pieces, of which only the forms guide is used. Progressive disclosure fills it under half with a list of guides, the forms guide and one failure message, all used, while five guides are never loaded.](/guides/progressive-disclosure.svg)

*An illustration, not a measurement. Both rows do the same task with the same information available: the top row pays for all of it before knowing what it needs, the bottom row loads a short list, then only what the task calls for.*

Progressive disclosure gives an agent the least it needs for its next decision, plus an exact pointer to the rest. Take a [skill](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview): the agent always sees its name and description, and the full instructions load only when the agent decides to use it.

The same pattern works for anything an agent reads, such as a command's output or the errors a check reports. It matters because an agent's context is limited, and whatever fills it competes with the task for attention.

## Three ways information reaches the agent

Once the first layer is small, the rest has to arrive in one of three ways.

| How it loads | What triggers it | Example | What it costs |
| --- | --- | --- | --- |
| Up front | Nothing, always present | An index in `AGENTS.md` | Context on every task |
| Lazily, by choice | The agent picks it from the first layer | A skill's instructions | Nothing until picked; lost if the agent never picks it |
| Lazily, on failure | A check finds a problem | A Vite Doctor diagnostic | Nothing until something breaks; one round trip after the mistake |

By choice, the first layer names something and the agent opens it, as with a skill's instructions. On failure, nothing loads until a check finds a problem, and then the agent gets what failed and how to fix it.

Take the rule "do not call raw `fetch` in setup". As a line in `AGENTS.md`, it takes space in every session, even those that never touch that code. As a rule in [Vite Doctor](https://vite-doctor.onmax.me), nothing about it reaches the agent until the agent breaks it. Then it gets the message, the fix, the location, and a link to a page that explains more.

The failure trigger only works for rules a tool can check, and it arrives after the mistake. A person or another agent can also send information mid-task, but you can't design that into what the agent reads, so the table leaves it out.

## Where it fails: the first layer

The agent decides from the first layer alone. If the first layer does not lead it on, the rest never loads. Nothing errors; the agent answers without it.

In our [Skill packs](/guides/skill-packs) tests, a group of UI skills sat behind one router skill with a one-line description. Asked for a colour palette, the agent used no skill, though the palette skill was there.

| Where | What the agent could see | What happened |
| --- | --- | --- |
| [Vercel's agent evals](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals), January 2026 | A skill with Next.js docs, listed by its description | "In 56% of eval cases, the skill was never invoked." |
| Our router test in [Skill packs](/guides/skill-packs) | One router description of one line | The right skill was reached 5 of 10 times; 8 of 10 once the description held the trigger words of the skills behind it |
| Our [nuxt-evals](https://nuxt-evals.onmax.me), November 2026 | Skills and the Nuxt MCP installed; a prompt that never mentions them | Opus 5.5 barely opened the skills on its own, and the Nuxt MCP was called at most once per run |

Told to use the skills, Opus read them, and the apps did not get better. So that row shows information the agent did not pick, not information that would have helped.

In all three, the information behind the first layer was fine; the first layer never sent the agent to it.

## Four rules

1. **Put the words the agent decides by in the first layer.** The agent chooses from it alone, as the router row above shows. Test it with the router test from [Skill packs](/guides/skill-packs): ten prompts that should trigger and three that should not.
2. **Put the answer first.** When output is too long, the tool running the agent cuts the middle, and line 1 survives.
3. **When you leave something out, say how much and how to get it.** A cut with no pointer hides information the agent doesn't know exists; give one exact command, path or URL it can use as written, and let it always ask for everything.
4. **Keep it one step deep.** The rest should not point to a further layer the agent must also choose to open; Anthropic's [skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) say "Keep references one level deep".

Here is one noisy run of a command, 2 errors and 120 warnings, seen by an agent two ways (an illustration, not a recorded run). First, the tool running the agent cut the middle, and both errors with it:

```text
warn ACME010 src/routes/a.ts:4:1 Alias shadows a workspace package
warn ACME010 src/routes/b.ts:9:1 Alias shadows a workspace package
... 38 more warnings ...
[... 14,200 characters truncated by host ...]
warn ACME010 src/routes/z.ts:12:1 Alias shadows a workspace package
```

Second, the answer is on line 1, errors come first, and the last line says what was left out and how to get it:

```text
acme lint: failed. 2 errors, 120 warnings in 212 files (0.9s).
error ACME001 src/app.ts:14:3 Route handler reads process.env at module scope. fix: Read it inside the handler
error ACME004 src/db.ts:3:1 Top-level await in a server entry. fix: Move the call into the plugin setup
warn ACME010 src/routes/a.ts:4:1 Alias shadows a workspace package
next: acme lint --fix   (applies 2 safe fixes)
hidden: 119 warn. rerun: acme lint --full, or acme lint --format json
```

The second shape is what [readerly](https://readerly.loadsheet.dev/guide/agents) prints for an agent.

## When to load it up front anyway

Lazy is not always the better choice. In January 2026 Vercel [tested](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals) agents on Next.js 16 APIs that the models had not been trained on.

| Setup | Pass rate |
| --- | --- |
| No docs | 53% |
| Docs as a skill | 53% |
| Skill with explicit instructions | 79% |
| 8 KB docs index in `AGENTS.md` | 100% |

The skill matched no docs because it often went unopened, the 56% from the table above. And the winner was not the full docs up front but an 8 KB index pointing to them: still progressive disclosure, with the first layer where the agent could not skip it.

Up front has a cost too. A study of repository context files, [Evaluating AGENTS.md](https://arxiv.org/abs/2602.11988), found they "do not generally improve task success rates, while increasing inference cost by over 20% on average".

Our reading of the two: load up front only what every task needs and the model cannot guess, and leave the rest lazy.

A longer guide on loading skills lazily is [on the way](https://github.com/words-with-agents/website/issues/4).

## Credits

The name isn't ours. Jakob Nielsen described progressive disclosure for interfaces people use in a [2006 NN/g article](https://www.nngroup.com/articles/progressive-disclosure/). Applying it to agents isn't our idea either; the skills documentation of both [Anthropic](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) and [OpenAI's Codex](https://learn.chatgpt.com/docs/build-skills) uses the term.

Related guides:

- [Skill packs](/guides/skill-packs), on a group of skills behind one router.
- [Hosted instructions](/guides/hosted-instructions), on a page of instructions behind a short prompt the user pastes.
