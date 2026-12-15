---
navigation.group: VII
title: Skill packs
description: Route related tasks through one visible skill. Measure how often the agent reaches the right file before replacing a flat list.
---

Use a skill pack when related instructions compete for space or people have trouble finding the right one. Give the pack one visible **router**, a skill that directs the agent to the files needed for a task. Keep individual skills visible when they fit and the agent already selects them reliably.

![A flat list puts 20 descriptions in the initial prompt. A router exposes one description and opens files for a UI request.](/guides/skill-packs/context.svg)

## Define what the router covers

Write the description using the words people use to request each kind of work. The agent sees that description before it can read the routing rules. A topic that appears only inside the router may never trigger it.

Link directly to each target by path, relative to the router's `SKILL.md`. A workflow should point to the first unfinished step. A reference pack should point to the applicable topic. For a request that spans several topics, list the files to read together.

## Example of a user interface pack

This example uses a structure inspired by [ibelick/ui-skills](https://github.com/ibelick/ui-skills) (MIT). Save the following as `ui/SKILL.md` and supply the files it names.

```md
---
name: ui
description: Use to build or improve a UI, including screens, layout, typography, color palettes, spacing, motion, mobile behavior and accessibility reviews.
---

Choose files by the requested change. Read all matching files.

| Task | File |
| --- | --- |
| Build a screen or change the layout | references/layout.md |
| Adjust headings or type size | ../ui-typography/SKILL.md |
| Choose a color palette | references/color.md |
| Adjust spacing | references/spacing.md |
| Change motion | references/motion.md |
| Fix a mobile layout | references/layout.md and references/mobile.md |
| Review accessibility | references/accessibility.md |
| Improve a UI with no specific concern | ../ui-typography/SKILL.md, references/color.md, references/spacing.md and references/motion.md |
```

For "Make the headings bigger", the typography file is enough. For "Improve this UI, something feels off", open the files for typography, color, spacing and motion.

![A request about headings opens one file. A general request opens type, color, spacing and motion.](/guides/skill-packs/routing.svg)

## Control which skills appear

Use plain files under `references/` for material that only the router needs. A sibling skill such as `ui-typography` has its own `SKILL.md` and can appear independently. If it should load only through the router, configure the clients that discover it.

The [Agent Skills specification](https://agentskills.io/specification) defines no shared setting for hiding a skill. Clients differ in whether they list a skill, let the model invoke it or allow a person to call it directly.

| Client | Setting | Effect to verify |
| --- | --- | --- |
| [Claude Code](https://code.claude.com/docs/en/skills) | `disable-model-invocation: true` in the skill's frontmatter | The model cannot invoke the skill. The router can still read its file. |
| Claude Code | `user-invocable: false` in the same frontmatter | The skill disappears from the slash menu. |
| [Codex](https://learn.chatgpt.com/docs/build-skills) | Set `policy.allow_implicit_invocation` to `false` in `agents/openai.yaml`. | Automatic selection is disabled. A person can still call `$name`. |
| Grok | Set both frontmatter flags shown for Claude Code. | Check automatic invocation and the slash menu separately. |
| Antigravity | Some bundled skills use `disable-model-invocation: true`. | This behavior is undocumented. Test it in the installed version. |

For the example, add these fields to the existing frontmatter in `ui-typography/SKILL.md`.

```yaml
disable-model-invocation: true
user-invocable: false
```

For Codex, put this policy in `ui-typography/agents/openai.yaml`.

```yaml
policy:
  allow_implicit_invocation: false
```

Check both the initial listing and direct file access. Hiding an entry affects discovery. File permissions still determine whether the agent can read it.

## Measure the size of the listing

The [specification](https://agentskills.io/specification) limits a name to 64 characters and a description to 1,024. The space available for the full listing depends on the client and model. Check the installed version before relying on these December 2026 limits.

- [Claude Code](https://code.claude.com/docs/en/skills) budgets 1% of the context window by default. `skillListingBudgetFraction` adjusts it. Under pressure, descriptions of less-used skills can disappear while names remain.
- [Codex](https://learn.chatgpt.com/docs/build-skills) budgets up to 2% of the context window, or 8,000 characters for an unknown window. `skills.max_context_tokens` can raise the budget up to 10,000 tokens. In [one reported setup](https://github.com/openai/codex/issues/24299), Codex shortened 103 of 119 descriptions.

Inspect what the model actually receives, including any shortened descriptions or omitted entries. Apply the same [progressive disclosure](/guides/progressive-disclosure) principle to large tool lists. [Anthropic's tool search documentation](https://code.claude.com/docs/en/agent-sdk/tool-search) discusses selection accuracy as the list grows.

## Test the router

Compare the flat list and the pack with the same model, client and remaining skills.

1. Select ten real prompts that need the pack and three unrelated prompts. Record the expected files for each before testing.
2. Add a unique temporary marker to a hidden skill's description. Check the initial listing for that marker before the agent reads any files.
3. Run each prompt in a fresh session. Record whether the router ran and which target files the agent opened. Check the result of the task separately.
4. Repeat the run, then remove the marker. Report each run separately so differences remain visible.

A useful acceptance threshold for this test is at least 9 of 10 correct selections per run, no activations on the three unrelated prompts and no marker in the initial listing. Compare the results with the flat list before adopting the pack.

For automated runs, Claude Code offers `claude -p --output-format stream-json --verbose --tools "Skill,Read"` and Codex offers `codex exec --json`. Supply the test prompt to each command. Use the event output to check file reads and inspect the client's initial context separately.

## Results from one router test

In December 2026, Words With Agents tested a UI router for 19 hidden skills in Claude Code. The following results cover ten prompts intended to reach a specific skill.

| Listing or router description | Correct selections |
| --- | --- |
| Flat list | 10 of 10 |
| Router listing every child skill | 9 of 10 |
| Router using the children's trigger words | 8 of 10 |
| One-line router description | 5 of 10 |

The router listing every child had zero activations on the three unrelated prompts. In a separate Codex check, the router opened the intended file. These results describe that setup. Use the same comparison on the skills and prompts the team actually uses.
