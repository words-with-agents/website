---
title: Skill packs
description: One visible router skill per area and the files or hidden skills behind it, with rules, a UI example, per-harness hiding flags, and the router test.
---

A skill pack is one visible router skill per area plus the knowledge behind it. That knowledge can be plain reference files, tables, checklists, or hidden skills. Every visible skill loads its name and description into the prompt on every session. When several skills in one area, such as UI or SEO, answer to the same words, they compete for invocation and bloat the listing. A pack puts one router in the listing and moves the rest behind file paths, so the agent reads only the file that matches the task.

## The rules

1. **One visible router per area.** Name it after the work, such as `ui` or `seo`, not `ask-x` or `using-x`. Put the area's triggers in its description, because the agent never sees the hidden files.
2. **Put your own docs inside the router folder, and keep adopted skills in their own hidden folders beside it.** A pack holds two kinds of content, and each needs a different place:

   ```text
   skills/
   ├── ui/                          router, the only visible skill
   │   ├── SKILL.md
   │   └── references/
   │       └── onmax-me-design.md   our own doc, a plain file
   └── emil-typography/            adopted skill, hidden
       ├── SKILL.md
       └── SOURCE.md
   ```

   - **Your own doc is a plain file under `references/`.** It has no `SKILL.md`, so no harness lists it as a skill and there is nothing to hide. The same file works in every harness, and the router reads it by path.
   - **An adopted skill keeps its own folder, hidden.** It is a full skill, so every harness lists it next to the router unless you hide it, and the agent could pick it directly and skip the router. Keeping the folder whole, instead of pasting its text into `references/`, lets you diff it against upstream and pull in updates. Rule 6 covers `SOURCE.md`.
3. **Route from evidence, not guesses.** A workflow pack checks a step, file, and done-when table against files on disk, so the first unfinished step sets the phase. A reference or rule pack routes by phase of the work, then by topic such as type, color, or motion, with an overlaps table for pairs the agent confuses.
4. **Let the request override state, and cap each pass.** "Make it work on phones" jumps to the mobile file even when an earlier step is unfinished, while "continue" runs the current phase. Load one file, or two in sequence at most, then stop. Loading four rule sets at once dilutes all of them.
5. **Read targets by file path.** The router reads `references/<file>.md` or `../<skill>/SKILL.md` directly, and relative paths inside a file resolve from that file's folder. Replace any "run skill X" cross-reference with a file link, because the Skill tool cannot call hidden skills.
6. **Keep adopted files on disk.** Copy third-party skills or docs into your repo and trim them to what you use instead of fetching them at runtime. Give each adopted folder a `SOURCE.md` with its upstream URL, pinned commit, and local edits.
7. **List every file and pass the router test.** Any file missing from the router is unreachable, and a missed router trigger hides the whole area with no warning. Run the test below before keeping the pack.

## Example: the `ui` pack

Our `ui` pack adapts the UI skill layout from [ibelick/ui-skills](https://github.com/ibelick/ui-skills), licensed under MIT, to these rules. The router is in `ui/SKILL.md`, with display metadata in `ui/agents/openai.yaml`. It routes to both a plain reference doc in `ui/references/onmax-me-design.md` and hidden sibling `emil-*` skill folders.

Its frontmatter lists the area's triggers, trimmed here for brevity:

```yaml
---
name: ui
description: "Use for UI work: screens, components, forms, typography, color, surfaces, motion, accessibility, mobile feel, performance, or UI review."
---
```

The router tells the agent to pick one skill, or two at most, and read `../<folder>/SKILL.md` by file path. Three rows from its phase table narrow the group:

```md
| Phase | The user says | Group |
| --- | --- | --- |
| Foundation | "build this screen", "lay this out" | Start here |
| Works, feels off | "make it feel finished", "this is janky", "broken on mobile" | Refine |
| Done | "does this look right", "review before I ship", "we launch Thursday" | Check |
```

Two rows from its overlaps table settle pairs the agent confuses:

```md
| Torn between | Ask | Then |
| --- | --- | --- |
| ui-polish / ui-review | Fixed, or told what's wrong? | Fixed → polish. Told → review. |
| animations / performance | Looks wrong, or drops frames? | Looks wrong → animations. Drops frames → performance. |
```

The router also defines a stacking order for multi-step passes and a "When nothing fits" rule so the agent answers backend or database questions normally instead of forcing UI rules onto them.

Each hidden sibling skill sets three flags across two files, as in `emil-typography`:

```yaml
# emil-typography/SKILL.md frontmatter
disable-model-invocation: true
user-invocable: false

# emil-typography/agents/openai.yaml
policy:
  allow_implicit_invocation: false
```

## The anti-pattern: a remote catalog router

A skill that queries an external catalog on every request, downloads several files on the fly, and applies them all at once is not a skill pack. Because nothing lives on disk, you cannot read, trim, pin, or test what it loads. Relative links inside downloaded files break, and the same prompt can follow different rules on different days.

Use external catalogs to pick skills to copy into your repo under rule 6, then remove the catalog skill so it does not compete with your pack.

## When not to make a pack

- Keep standalone skills with their own trigger words flat, such as a 2FA handoff or a check before posting on external repositories.
- Build a pack when several skills or reference files compete for the same words, or when a job has ordered steps.
- Do not leave a second visible skill competing for the same triggers as the pack. Merge it or give it distinct trigger words.
- Stop at one level. Do not build a router of routers.

## Hiding a skill, per harness

Plain files inside the router folder need no flags. For sibling skill folders, the open Agent Skills spec at agentskills.io defines no hiding field, so each harness uses its own.

| Harness | Flag or file | Effect |
| --- | --- | --- |
| Any harness | Plain file, not a skill folder | Never listed anywhere. |
| Claude Code | `disable-model-invocation: true` in `SKILL.md` | Description leaves the context and the Skill tool cannot invoke it. Reading by path still works. |
| Claude Code | `user-invocable: false` in `SKILL.md` | Also removed from the `/` menu. |
| Codex | `policy: allow_implicit_invocation: false` in `agents/openai.yaml` | Absent from the prompt listing; typing `$name` still runs it. Codex ignores `disable-model-invocation: true`. |
| Grok | `disable-model-invocation: true`, `user-invocable: false` in `SKILL.md` | Documented to block model invocation and remove the skill from the slash menu. |
| Antigravity | `disable-model-invocation: true` in `SKILL.md` | Used by bundled skills, though undocumented. Verify before relying on it. |

Set both the `SKILL.md` frontmatter flags and `agents/openai.yaml` on every hidden skill. Each harness ignores the fields it does not know. Harness behavior changes across releases, so verify hiding yourself. Put a unique token in one hidden skill's description, start a fresh session, and check the session log to confirm the token does not appear in the listing.

Read the [Claude Code](https://code.claude.com/docs/en/skills) and [Codex](https://learn.chatgpt.com/docs/build-skills) docs.

## The risk and the router test

One description covers the whole area. If it fails to fire, every file behind it becomes unreachable with no warning. A pack cuts prompt size, not routing errors. Because the router description grows as it absorbs triggers, measure both.

The router test:

- Take ten real past prompts for the area and three that should not fire it.
- Run those prompts against your flat list first for a baseline.
- Put a unique token in one hidden skill's description, then run each prompt against the pack in a fresh session with your real skill list on every harness you use.
- Record the first file the agent reads and search the session log for the token.
- Repeat the run once, because a single run can flip a prompt.
- Pass: at least 9 of 10 reach the right file, 0 of 3 fire falsely, and no hidden name, description, or token appears in the listing.

To run it headless in Claude Code, `claude -p` with `--output-format stream-json --verbose` and `--tools "Skill,Read"` prints each tool call, and the session log lives under `~/.claude/projects/`. In Codex, `codex exec --json` prints each command, and the log lives under `~/.codex/sessions/`.
