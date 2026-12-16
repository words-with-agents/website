# Features: Words With Agents

Based on: Maxi's decisions in this session (2026-12-10 and 2026-12-11), the Council R1 architecture (Opus 5.5, GPT-6.2 Sol, Fable 5.2), the Step 1 Council review, the 8-perspective domain review, the git history manifesto (`git show 9ad1f03:content/landing/manifesto-v24.md`), the Llull wheel seal brand (`design/hero-academic`), the three paused drafts in PRs #1–#3, the eight open guide issues (`words-with-agents/website#4` to `#11`), the GitHub org listing and per-repo `LICENSE` check via `gh api` (checked 2026-12-11: all 12 non-placeholder public tool repos have `MIT License` in `LICENSE`; `glosslint` shows GitHub SPDX `NOASSERTION` despite its MIT `LICENSE` and MIT npm metadata), and `npm view` verification of all 13 tool packages (checked 2026-12-11: 11 non-placeholder MIT packages published on npm, `hookreply@0.0.0` is a placeholder, and `is-skill-ok` is GitHub-only under MIT).

The site has one primary unit: the **guide**, indexed around **seven plain-language questions** covering working with AI agents. Everything else supports the guides.

| Feature | What it does | Plan | Status | Source |
|---|---|---|---|---|
| Three atomic starter guides | First three foundational guides required for launch: (1) **Agent vs. chat: what to hand off, and what not to** (Question 1), (2) **Checks over reminders** (Question 4), (3) **Review on the artifact, not in the chat** (Question 5) | all (free) | launch (planned; in-progress preview shows working outline) | student, Step 1 Council |
| Seven-question guide map | Organizes the entire manual around seven plain-language questions: (1) What to hand off, and what not to, (2) What it knows, and must never see, (3) What it can touch and do, (4) How you know it is right, (5) How you review, steer and recover, (6) How a team shares and owns it, (7) How it scales | all (free) | planned (working outline in preview build; live guide links at launch) | student, council R1, 8-perspective review |
| Repeatable guide structure | Every guide follows one consistent structure: durable plain-language idea, familiar vendor tool (with when staying there is enough), concrete conditions where it stops, open spec and open tools (ours beside others'), and dated technical details for builders | all (free) | planned | council R1, student |
| Glossary of basic terms | Short, plain definitions of atomic agent concepts (agent, token, context, tool, skill, MCP, artifact, check) linked inline from guides so non-engineers never bounce on jargon | all (free) | planned | student, council R1 |
| Manifesto and values | Preserves the Wittgenstein opening and five concentric levels around the model, adds four core values (augment people, start from clear atoms, share freely, build on open standards in the spirit of UnJS) | all (free) | revising (v24 in git history; values update planned) | `git show 9ad1f03:content/landing/manifesto-v24.md`, student |
| Open tools behind the guides | Open-source, vendor-neutral tools (`vite-doctor`, `loadsheet`, `glosslint`, `readerly`, `skillrc`, `fleetrc`, `is-mcp-ok`, `fleetjobs`, `whatfrees`, `fleethosts`, `whoasks` on npm; `is-skill-ok` on GitHub; plus third-party open tools) linked inside the guides where they solve a concrete condition, with a compact link/index so visitors can browse them | all (free) | live on GitHub & npm (12 public MIT `LICENSE` repos verified via `gh api`, 11 non-placeholder MIT packages on npm, checked 2026-12-11; note GitHub SPDX reports `glosslint` as `NOASSERTION` though its `LICENSE` file and npm metadata are MIT; `/tools` index page planned) | `github.com/words-with-agents`, `gh api`, `npm view` (2026-12-11), student |
| Discord community | A server created before launch where practitioners across fields discuss each guide (one thread per guide), bring real non-software cases, and propose new guides | all (free) | launch (to be created before launch) | student |

## Integrations

- Open specifications: guides and tools build on vendor-neutral specs (Agent Skills, Model Context Protocol / MCP, plain Markdown and config files) so setups move across providers (student, PRs #1–#3).
- Familiar vendor tools as bridges: guides credit mainstream features (Claude Artifacts, ChatGPT Canvas, Claude Projects, Claude Code, Codex) fairly and state plainly when staying with them is enough (student, council R1).

## Limits

- `wordswithagents.com` currently serves only a live placeholder page, and no Discord server is live yet; launch of the manual is gated on publishing the three starter guides and opening the Discord server (student, Step 1 Council).
- In the pre-launch preview, clicking any question opens its working outline; Discord links stay withheld until the server invite URL is created (student).
- The three existing coding-agent drafts in PRs #1–#3 (`skill-packs.md`, `progressive-disclosure.md`, `hosted-instructions.md`) are paused while the three atomic starter guides are written first (student).
- Initial measurements come from coding agents; non-software field cases (sales, research, operations, legal) are not published yet (student).
- Not a course, not profession-specific silos, not model news or leaderboards, and not open anonymous wiki editing at launch (student, council R1).
