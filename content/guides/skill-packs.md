---
title: Skill packs
description: Put one visible router skill in front of the files and hidden skills for an area, with rules, a UI example, hiding flags per harness, context limits, and a router test.
---

A skill pack is a set of skills for one area of work, such as UI, SEO, or a team's own process. You keep and use those skills together so the agent has everything that area needs. A pack can be a workflow, a reference, or both.

The first problem is memory. Nobody memorizes every skill in a pack. Once a pack has 10 or 20 skills, you cannot keep in mind which one does what.

The second problem is cost. Every skill's description sits in the agent's prompt in every session, and similar descriptions compete.

One way to solve both problems is a single router skill whose only job is to send the agent to the right skill or file in the pack. Only its short description is always in the prompt. The router's body lists the skills, and the agent reads it only when the pack is in use. You can describe each skill in detail there without paying for it in sessions that never touch the pack. This guide shows how to build and test a router.

With 20 separate UI skills, all 20 descriptions sit in the prompt in every session. With a `ui` pack, only the router description stays there, and the body and linked files load only when a UI request comes in.

```mermaid
flowchart TB
  subgraph flat["Without a pack: 20 visible UI skills"]
    direction TB
    F0["In the prompt in every session:<br/>20 descriptions, about 100 tokens each<br/>ui-typography, ui-color, ui-motion, 17 more"]
  end
  subgraph pack["With a pack: one visible router"]
    direction TB
    P1["In the prompt in every session:<br/>the ui description"]
    P2["Loaded when a UI request comes in:<br/>the ui/SKILL.md body"]
    P3["Loaded only when picked:<br/>the files it points to"]
    P1 -.->|a UI request| P2 --> P3
  end
```

## The rules

1. **One visible router per area.** Name it after the area, such as `ui` or `seo`, not `ask-x` or `using-x`. Do not leave a second visible skill competing for its triggers. Its description must carry every trigger in the pack, because it is the only text the agent sees for the area.
2. **Keep one level of pointers.** Have the router link straight to every file the agent should read, and stop there. Each extra hop lowers the chance the agent follows it, so a hidden skill that points to its own reference files is two levels deep and the agent rarely reaches the second. Write firm triggers on each pointer line, such as "ALWAYS read `references/typography.md` before you set type."
3. **Route by step or by topic.** There are two kinds of skill pack. A workflow pack walks through steps in order. Its router checks what is already done, such as files on disk, and sends the agent to the first unfinished step. A reference pack has no phases or order. The agent looks up the topic it needs, and an overlaps table separates pairs of skills the agent confuses. One pack can have both.
4. **Load as much as the request needs.** What the agent loads depends on how specific the request is. A specific request goes straight to its file and skips the rest. A vague one, such as "Improve this UI, something feels off", loads several references.
5. **Read targets by file path.** Point to `references/<file>.md` or `../<skill>/SKILL.md` directly, since relative paths resolve from the file that contains them. Replace any "run skill X" instruction with a file path because the Skill tool cannot call hidden skills.
6. **List every file and test the router.** Any file missing from the router is unreachable, and a missed trigger hides the whole area with no warning. Run the router test below before keeping the pack.

## Example: a `ui` pack

This `ui` pack is laid out like [ibelick/ui-skills](https://github.com/ibelick/ui-skills) (MIT). Its router in `ui/SKILL.md` points to plain files such as `references/design-system.md` and to hidden sibling skills.

Router frontmatter in `ui/SKILL.md`:

```yaml
---
name: ui
description: "Use for UI work: screens, components, forms, typography, color, surfaces, motion, accessibility, mobile feel, performance, or UI review."
---
```

Routing table in `ui/SKILL.md` to match what the user is doing and pick the files to read:

```md
| Situation | The user says | Group |
| --- | --- | --- |
| Foundation | "build this screen", "lay this out" | Start here |
| Works, feels off | "make it feel finished", "this is janky", "broken on mobile" | Refine |
| Done | "does this look right", "review before I ship", "we launch Thursday" | Check |
```

Following rule 4, a specific request goes from `ui/SKILL.md` straight to one file. A vague one goes to the Refine group and loads several files.

```mermaid
flowchart LR
  S["Specific: 'Make the headings bigger'"] --> R1["ui/SKILL.md"] --> T1["references/typography.md"]
  V["Vague: 'Improve this UI, something feels off'"] --> R2["ui/SKILL.md, Refine group"]
  R2 --> A["references/typography.md"]
  R2 --> B["references/color.md"]
  R2 --> C["references/spacing.md"]
  R2 --> D["../ui-motion/SKILL.md"]
```

Flags on a hidden sibling skill:

```yaml
# ui-typography/SKILL.md frontmatter
disable-model-invocation: true
user-invocable: false

# ui-typography/agents/openai.yaml
policy:
  allow_implicit_invocation: false
```

## How to hide a skill in each harness

Plain files inside the router folder need no flags. Sibling skill folders do, because agentskills.io defines no hiding field and each harness uses its own.

| Harness | Flag or file | Effect |
| --- | --- | --- |
| Any harness | Plain file, not a skill folder | Never listed anywhere. |
| Claude Code | `disable-model-invocation: true` in `SKILL.md` | Description leaves the context and the Skill tool cannot invoke it. Reading by path still works. |
| Claude Code | `user-invocable: false` in `SKILL.md` | Also removed from the `/` menu. |
| Codex | `policy: allow_implicit_invocation: false` in `agents/openai.yaml` | Absent from the prompt listing, though typing `$name` still runs it. Codex ignores `disable-model-invocation: true`. |
| Grok | `disable-model-invocation: true`, `user-invocable: false` in `SKILL.md` | Documented to block model invocation and remove the skill from the slash menu. |
| Antigravity | `disable-model-invocation: true` in `SKILL.md` | Used by bundled skills, though undocumented. Verify before relying on it. |

Set both the `SKILL.md` flags and `agents/openai.yaml` on every hidden skill, since each harness ignores unknown fields. See the [Claude Code](https://code.claude.com/docs/en/skills) and [Codex](https://learn.chatgpt.com/docs/build-skills) docs for details.

## Limits

These numbers are as of December 2026. The exact budgets will change, while the principle stays.

- **[Agent Skills spec](https://agentskills.io/specification).** `name` allows up to 64 characters and `description` up to 1,024. Startup loads every skill's name and description, about 100 tokens each. The body loads only when the agent uses the skill.
- **[Claude Code](https://code.claude.com/docs/en/skills).** The skill listing gets 1% of the model's context window, which `skillListingBudgetFraction` can raise. When it overflows, every skill name stays, while Claude Code drops descriptions starting with the skills you use least. Each description plus `when_to_use` cuts off at 1,536 characters.
- **[Codex](https://learn.chatgpt.com/docs/build-skills).** The listing uses at most 2% of the context window, or 8,000 characters when the window is unknown, and `skills.max_context_tokens` can raise it up to 10,000 tokens. Over budget, Codex shortens descriptions first and may leave whole skills out of the initial list with a warning. In [a real report](https://github.com/openai/codex/issues/24299), 119 skills at about 232 characters each left 103 descriptions truncated.
- **Tools in general.** [Anthropic's tool search docs](https://code.claude.com/docs/en/agent-sdk/tool-search) say selection accuracy degrades when more than 30 to 50 tools load at once.
- **Our measurement.** In a December 2026 Claude Code test of a `ui` router in front of 19 hidden skills, across 10 should-fire and 3 should-not prompts, a flat list of all skills reached the right one 10/10. The router reached 9/10 with 0/3 false fires when its description listed every child, 8/10 with the children's trigger words, and 5/10 with a one-line description. In Codex, the router fired and opened the right child.
- **What that means.** A router does not beat a flat list on accuracy when the list fits. It wins once the list no longer fits, or once you cannot keep the skills in mind, and only when its description carries the children's triggers.

## Test the router

One description covers the whole area, so if it does not fire, the agent never reaches any file behind it.

1. Pick ten real past prompts that should trigger the pack and three that should not.
2. Put a unique token in one hidden skill's description, then run each prompt in a fresh session with your full skill list.
3. Check the first file the agent reads and search the session log for the token.
4. Repeat once, since a single run can flip a prompt.

A pack passes when at least 9 of 10 prompts read the right file, 0 of 3 fire falsely, and the unique token never appears in the listing. To run this headless, use `claude -p --output-format stream-json --verbose --tools "Skill,Read"` with logs under `~/.claude/projects/`, or `codex exec --json` with logs under `~/.codex/sessions/`.
