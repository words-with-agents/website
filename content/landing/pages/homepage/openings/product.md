# Opening: homepage, product-led

Lead: product

## 2. Hero
<!-- Layout: split -->

**Headline:** "Open-source checks for what your coding agent writes."
**Subhead:** "For developers who use Claude Code, Codex, or Cursor every day and keep finding CLAUDE.md ignored. Words With Agents builds ready-made checks you run on the repo instead of adding another paragraph to AGENTS.md."
**Checklist:**
- ✓ Check Nuxt, Vue, Nitro, and Vite apps with one command
- ✓ Lint product words in code and docs from one `.agents/glossary.md` file
- ✓ Print the file, line, rule, and fix on every finding

**CTA Primary:** `Follow on GitHub` → https://github.com/words-with-agents
**Next to the button:** "Free and open source. Run the tools with no account. Unfollow anytime."
**CTA Secondary:** `Read the manifesto` → https://drop.vitehub.dev/d/qjg26h92f6h5/manifesto-ship-the-check

> **Visual:** Example Nuxt run flagging NUXT0026 with fix line (file: screenshots/vite-doctor-nuxt0026-failing.png)
> **Badge:** 27,000+ npm downloads for vite-doctor in the week read 4 Dec 2026

---

## 6. How it works
<!-- Layout: timeline -->

**Headline:** "Let your repo check what the agent sends back."

### Step 1: Run a check on your project
Run `pnpm dlx vite-doctor .` on a Nuxt, Vue, Nitro, or Vite project with no config. For product terms, point `glosslint` at `.agents/glossary.md` through ESLint, Oxlint, x18n, or its CLI.

> **Visual:** Example glosslint run flagging "rack" with fix (file: screenshots/glosslint-avoid-finding.png)

### Step 2: Let your agent read the fix
`vite-doctor` detects coding agent runtimes and switches to its compact agent report, or you can pass `--format agent` for one JSON line. That output gives your agent the file, line, rule, and fix, plus the commands to verify and rerun, instead of a bare rejection.

> **Visual:** Example vite-doctor JSON report with fix and rerun commands
<!-- TODO: needs screenshot of proof/data/vite-doctor-agent.txt rendered as terminal output -->

### Step 3: Put the check in pre-commit or CI
`glosslint` exits 1 on a finding, while `vite-doctor` exits 0 on warnings unless you pass `--max-warnings 0`. Put the command in pre-commit or CI so your project rules still hold after a session compacts or when you switch agents.

> **Visual:** Example CI check exiting 1, then 0 after fix
<!-- TODO: needs screenshot of a CI or pre-commit run using --max-warnings 0 exiting 1, then exiting 0 after fix (from proof/data/vite-doctor-exit.txt and proof/data/vite-doctor-after-fix.txt) -->

---
