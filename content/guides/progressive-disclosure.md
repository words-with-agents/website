---
navigation.group: II
title: Progressive disclosure
description: Decide what an agent needs at the start, what it can look up and what a failed check should explain.
---

Give the agent enough information to make its next decision and a direct way to get the rest. This is **progressive disclosure**. Keep the condition for opening a reference visible wherever the agent makes that choice.

![Two ways to load instructions for a form. The first loads seven guides. The second loads an index, the forms guide and a diagnostic.](/guides/progressive-disclosure.svg)

*The diagram illustrates which instructions load. The bar lengths are estimates.*

## Choose when to supply information

| When | Use for | Cost or limitation |
| --- | --- | --- |
| At the start | A rule every task needs or an index of available guides | Takes space in every session. |
| On request | A [skill](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) or reference for a particular task | The agent must recognize when to open it. |
| When a check fails | A specific problem a tool can detect and explain | Requires a check and a correction after the first attempt. |

Put a constraint up front if breaking it would cause harm before a check could intervene. For a recoverable mistake, a diagnostic can supply the rule at the point of use. For example, [Vite Doctor](https://vite-doctor.onmax.me) can flag a raw `fetch` call in setup and provide the location and a fix.

## Make the first decision possible

1. Name the task in the words people use to request it. A router for color palettes needs a description that mentions color.
2. Put the outcome and the most important failures first. A client may shorten long output.
3. State what was omitted and how much. Give an exact path, URL or command for retrieving it.
4. Link directly to the needed file. Each intermediate index adds another choice. [Anthropic's authoring guidance](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) recommends keeping references one level deep.

[Hosted instructions](/guides/hosted-instructions) apply the same principle to a short prompt that points to a full procedure.

## Check a shortened result

This illustrative command output follows the approach used by [readerly](https://readerly.loadsheet.dev/guide/agents). It gives both errors before the first warning.

```text
acme lint failed. 2 errors and 120 warnings in 212 files.
error ACME001 src/app.ts:14:3 Read process.env inside the handler.
error ACME004 src/db.ts:3:1 Move top-level await into plugin setup.
warn ACME010 src/routes/a.ts:4:1 Alias shadows a workspace package.
119 warnings omitted. Run acme lint --full for the full list.
Run acme lint --format json for machine-readable output.
```

Test the output in the intended client. The first line must identify the failure even if the client cuts the middle. Confirm that the full output contains both errors and all 120 warnings. The counts in the summary must match the complete list.

## Measure selection and task success separately

Record which file the agent opens, then check whether the result meets the task requirements. Opening a reference establishes that the agent reached it. The quality of the result requires a separate check.

In the [December 2026 Words With Agents router test in Skill packs](/guides/skill-packs#results-from-one-router-test), adding trigger words to a one-line router description raised how often the agent opened the right file. That section gives the full counts and test setup. Opening the file still does not guarantee a better result. The [November 2026 Nuxt evaluations](https://nuxt-evals.onmax.me) found that explicitly directing Opus 5.5 to read the skills increased use without improving the resulting apps.

In January 2026, [Vercel tested Next.js 16 tasks](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals) involving APIs outside the models' training data. The agent skipped the skill in 56% of cases when it had to choose on its own.

| Instructions available in that evaluation | Pass rate |
| --- | --- |
| No documentation | 53% |
| Documentation available as a skill | 53% |
| Explicit instruction to use the skill | 79% |
| 8 KB documentation index in `AGENTS.md` | 100% |

The index gave every run a way to locate the relevant pages. Loading more context also has a cost. In a separate study, [Evaluating AGENTS.md](https://arxiv.org/abs/2602.11988), repository context files increased average inference cost by over 20% without a general improvement in task success.

Compare the same tasks with and without the first layer. Include tasks outside its scope. Keep the information that improves selection or outcomes enough to justify its cost.

## Sources and terminology

Jakob Nielsen described [progressive disclosure in user interfaces](https://www.nngroup.com/articles/progressive-disclosure/) in 2006. Both [Anthropic](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) and [OpenAI](https://learn.chatgpt.com/docs/build-skills) use the term for agent skills.
