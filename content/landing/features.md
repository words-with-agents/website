# Features: Words With Agents

Based on: the README of each repo in the `words-with-agents` org (local checkouts), `npm view` for each package, the GitHub org page (2026-12-01), and the manifesto v24. Not checked: loadsheet's code (the local checkout has only a README), each tool's docs site.

The org's "features" are the manifesto and the tools. Copy names no tool in taglines or headings (manifesto rule: no product names, holds for 10 years), but a tools section on the page can list them.

| Feature | What it does | Plan | Status | Source |
|---|---|---|---|---|
| Manifesto | Says how we work with agents: five levels around the model, move proven fixes inward, load less context, define atoms, keep adapters thin | all | live, revising (v25) | `manifesto-v24.md`, Drop qjg26h92f6h5 |
| Vite Doctor | Finds framework bugs agents miss in Nuxt, Vue, Nitro and Vite apps, with a compact report for agents and a migration check (`pnpm dlx vite-doctor .`) | all | live, npm 0.3.1, 36 stars | /home/maxi/nuxt/vite-doctor/README.md |
| glosslint | Checks your product's words against one `.agents/glossary.md` that people and agents read, through ESLint, Oxlint, x18n and a CLI | all | live, npm 0.2.2, 8 stars | /home/maxi/onmax/glosslint/README.md |
| loadsheet | Reads session transcripts locally and shows what each skill, rules file, MCP server and subagent costs in context and whether it gets used | all | early, npm 0.1.7 | /home/maxi/onmax/loadsheet/README.md, npm |
| readerly | Shapes a CLI's output for whoever reads it: a person, a coding agent, CI, a pipe or JSON | all | private repo, npm 0.1.1 | /home/maxi/onmax/readerly/README.md, npm |
| fleetrc | The same skills on every agent and every machine, synced when an agent session starts | all | live, public repo | /home/maxi/onmax/skillfleet/package.json, GitHub (2026-12-05) |
| skillrc | Writes agent config files and syncs skills, hooks and MCP servers from git, npm and local folders into every coding agent | all | live, public repo | /home/maxi/onmax/skillrc/package.json, GitHub (2026-12-05) |
| is-mcp-ok | Checks an MCP server's tools/list against what each MCP client does with it; runs in Node, the browser and a Cloudflare Worker | all | live, public repo | /home/maxi/onmax/is-mcp-ok/package.json, GitHub (2026-12-05) |
| fleethosts | Reaches machines over ssh and Tailscale: resolves hosts and tags, runs a command on each, records the fleet a program last saw | all | live, public repo | /home/maxi/onmax/fleethosts/package.json, GitHub (2026-12-05) |
| whatfrees | Tells a coding agent what deleting each thing on the disk really frees, whether it's safe, and the command to run | all | live, public repo | /home/maxi/onmax/whatfrees/package.json, GitHub (2026-12-05) |

## Integrations

- Coding agents and harnesses: Vite Doctor detects agent runtimes and switches to an agent report; loadsheet reads transcripts "across every harness" (READMEs)
- ESLint, Oxlint, x18n: glosslint runners (glosslint README)
- Nuxt: `nuxt doctor` (vite-doctor README)

## Limits

- No website yet; the GitHub org page is the only public home (GitHub).
- The org has no profile README yet (no `.github` repo) (GitHub API).
- readerly's README says "private while in development and not published to npm", but npm has 0.1.1. Ask Maxi which is true before the page mentions it.
- The manifesto's H1 says "Agents with Words"; the org is "Words With Agents" (Maxi, 2026-12-01: use the org name everywhere).
