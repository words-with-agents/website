---
title: Skill packs
description: Put one visible router skill in front of the files and hidden skills for an area, with rules, a UI example, hiding flags per harness, and a router test.
---

A skill pack puts one visible router skill in front of the reference files and hidden skills for an area. Every visible skill sits in the prompt on every session, so overlapping skills in one area bloat the listing and compete with each other. The router keeps one entry in the listing and points the agent to the right file by path.

## The rules

1. **One visible router per area.** Name it after the area, such as `ui` or `seo`, not `ask-x` or `using-x`. Do not leave a second visible skill competing for the same triggers. Put all of the area's triggers in its description. It is the only text the agent sees for the area, so it decides whether the agent ever reaches the files behind it.
2. **Keep one level of pointers.** Have the router link straight to every file the agent should read, and stop there. Each extra hop lowers the chance the agent follows it, so a hidden skill that points to its own reference files is two levels deep and the agent rarely reaches the second. Write firm triggers on each pointer line, such as "ALWAYS read `references/typography.md` before you set type."
3. **Route from state or topic.** Workflow packs check files on disk to find the first unfinished step. Reference packs route by phase and topic, with an overlaps table for pairs the agent confuses.
4. **Load one file, two at most.** Let a specific request jump straight to its file, then stop after one or two files. Loading several rule sets at once dilutes all of them.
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

Phase table in `ui/SKILL.md` to pick one file, or two at most:

```md
| Phase | The user says | Group |
| --- | --- | --- |
| Foundation | "build this screen", "lay this out" | Start here |
| Works, feels off | "make it feel finished", "this is janky", "broken on mobile" | Refine |
| Done | "does this look right", "review before I ship", "we launch Thursday" | Check |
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

## Test the router

One description covers the whole area, so if it does not fire, the agent never reaches any file behind it.

1. Pick ten real past prompts that should trigger the pack and three that should not.
2. Put a unique token in one hidden skill's description, then run each prompt in a fresh session with your full skill list.
3. Check the first file the agent reads and search the session log for the token.
4. Repeat once, since a single run can flip a prompt.

A pack passes when at least 9 of 10 prompts read the right file, 0 of 3 fire falsely, and the unique token never appears in the listing. To run this headless, use `claude -p --output-format stream-json --verbose --tools "Skill,Read"` with logs under `~/.claude/projects/`, or `codex exec --json` with logs under `~/.codex/sessions/`.
