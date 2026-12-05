# Opening: homepage, story-led

Lead: story

## 2. Hero
<!-- Layout: split -->

**Headline:** "Stop adding rules your coding agent skips. Run a check instead."
**Subhead:** "Hand work to your agent without re-reading every diff for the same mistakes. Words With Agents builds free, open-source checks that move proven fixes from CLAUDE.md and AGENTS.md into your project."
**Checklist:**
- ✓ Run `vite-doctor` on Nuxt, Vue, Nitro and Vite with no config, or check product words with `glosslint` and one `.agents/glossary.md`
- ✓ Get the file, line and fix on findings, with compact agent output in `vite-doctor`
- ✓ Use in CI or pre-commit. `glosslint` exits 1 on findings, and `vite-doctor` exits 1 on warnings with `--max-warnings 0`

**CTA Primary:** `Follow on GitHub` → https://github.com/words-with-agents
**Next to the button:** "Free and open source. No account or card. One click, undo any time."
**CTA Secondary:** `Read the manifesto` → https://drop.vitehub.dev/d/qjg26h92f6h5/manifesto-ship-the-check
<!-- TODO: needs final site URL for the manifesto once published -->

> **Visual:** Example output: check flags $fetch with line and fix (file: proof/screenshots/vite-doctor-nuxt0026-failing.png)
<!-- TODO: needs real-project screenshot of an agent-broken rule caught and fixed -->
> **Badge:** 27,000+ npm downloads for vite-doctor in the week read 4 Dec 2026

---

## 4. Problem
<!-- Layout: cards -->

**Headline:** "Your rules file works right up until you stop watching."
**Subhead:** "Claude Code, Codex and Cursor read CLAUDE.md and AGENTS.md as extra context. Nothing stops the diff when the agent skips a line."

### An hour in, the rule slips
Your agent follows the file at the start of a task. Then compaction hits or the session runs long, and you open a diff to find CLAUDE.md ignored again.

> **Visual:** Compaction notice above a diff breaking a top rule

### Every fix turns into another paragraph
The agent breaks a rule, so you add another paragraph to AGENTS.md. The file grows until other rules lose weight, and you burn your weekly limit on rework.

> **Visual:** Bloated AGENTS.md diff adding another bold warning paragraph

### The agent guesses from stale memory and reports success
In a Nuxt or Vue app, it puts $fetch in setup or invents props and slots from an older release. In your docs, it uses the wrong product term and reports success.

> **Visual:** Green agent success message beside raw setup fetch

### Next session starts from zero
You walk the agent through a project quirk until it gets it right, then the session ends. Next morning, or after switching agents when a limit runs out, you explain it all over again.

> **Visual:** Blank new chat repeating yesterday's correction word for word

---
