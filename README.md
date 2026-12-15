# Words With Agents

[Words With Agents](https://wordswithagents.com) is an open manual for working with AI agents. This repository holds the [homepage drafts](content/landing/pages/homepage), [research](content/landing/research) and [examples](content/landing/proof/proof.md).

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

Guides and best practices live here, in [`content/guides/`](content/guides/), and not in the tool repositories: `words-with-agents/skills` holds only installable skills.

| Guide | What it covers |
| --- | --- |
| [Skill packs](content/guides/skill-packs.md) | How to build a skill pack: one visible router skill per area, and the files or hidden skills behind it |
| [Hosted instructions](content/guides/hosted-instructions.md) | How to host agent instructions at a URL behind a one-line prompt: the page, its checks, versioning and safety |
| [Progressive disclosure](content/guides/progressive-disclosure.md) | Give an agent the least it needs first, plus a pointer to the rest: skills, tools, CLI output, docs and APIs |
