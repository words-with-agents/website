# Words With Agents

[Words With Agents](https://wordswithagents.com) is an open manual for working with AI agents. The [site](app) uses Nuxt and [ViteHub Docs](https://vitehub.dev/docs/docs-site). The [homepage drafts](content/landing/pages/homepage), [research](content/landing/research) and [examples](content/landing/proof/proof.md) stay out of the published guide library.

## Run the site

Use Node 24 and pnpm. Run `pnpm install` and `pnpm dev` from the repository root. Run `pnpm generate` for the static site in `.output/public`, then `pnpm test` to check the rendered pages and Markdown copies.

Use the [local guide-writing skill](.agents/skills/wwa-guide/SKILL.md) to write or review a guide. To add a guide, create `content/guides/<slug>.md` with a title, description and `navigation.group` in its frontmatter. Choose one of the [seven phases](app/home.json) from `I` to `VII`. Guides in the same phase share a cover. The guide is available at `/guides/<slug>` and `/raw/guides/<slug>.md`.

## Find a tool

| I want to | Tool |
| --- | --- |
| Find unused skills and measure their context cost | [loadsheet](https://github.com/words-with-agents/loadsheet) |
| Sync skills and hooks across agents and machines | [fleetrc](https://github.com/words-with-agents/fleetrc) |
| Check how clients handle your MCP tools | [is-mcp-ok](https://github.com/words-with-agents/is-mcp-ok) |
| Catch framework bugs in Nuxt, Vue and Vite | [vite-doctor](https://github.com/words-with-agents/vite-doctor) |
| Check product terms against a shared glossary | [glosslint](https://github.com/words-with-agents/glosslint) |
| Queue builds and tests across machines | [fleetjobs](https://github.com/words-with-agents/fleetjobs) |
| See what deleting a folder would free, without deleting it | [whatfrees](https://github.com/words-with-agents/whatfrees) |
| Adapt CLI output for people, agents and CI | [readerly](https://github.com/words-with-agents/readerly) |
| Write agent configuration files from your own app | [skillrc](https://github.com/words-with-agents/skillrc) |
| Run a command across hosts over SSH or Tailscale | [fleethosts](https://github.com/words-with-agents/fleethosts) |

## Guides

Guides and best practices live here, in [`content/guides/`](content/guides/), and not in the tool repositories: `words-with-agents/skills` holds only installable skills. The index matches the [guide library](https://wordswithagents.com/guides), grouped by phase and sorted alphabetically by title within each phase. Each guide holds its own summary in frontmatter.

- **I. What to hand off, and what not to**
  - [Agent vs. chat](content/guides/agent-vs-chat.md)
- **II. What it knows, and must never see**
  - [Progressive disclosure](content/guides/progressive-disclosure.md)
- **III. What it can touch and do**
  - [How to make a good MCP server](content/guides/good-mcp-server.md)
  - [One list of operations, every interface](content/guides/one-operation-list.md)
- **IV. How you know it is right**
  - [Check a design file by drawing it](content/guides/design-sheet.md)
  - [Checks over reminders](content/guides/checks-over-reminders.md)
- **V. How you review, steer, and recover**
  - [Review on the artifact](content/guides/review-on-the-artifact.md)
  - [Seven ways to say a prompt](content/guides/seven-ways-to-say-a-prompt.md)
- **VI. How a team shares and owns it**
  - [Hosted instructions](content/guides/hosted-instructions.md)
  - [How to write a design.md an agent can use](content/guides/design-md.md)
- **VII. How it scales**
  - [Skill packs](content/guides/skill-packs.md)
