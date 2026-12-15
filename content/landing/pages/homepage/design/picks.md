# Design picks: homepage

## Never again

- A big abstract graphic in the hero
- Decorative dots or corner markers on visuals ("No sé por qué tengo puntos arriba a la izquierda")
- A framework-specific demo where a general one works (use a general TypeScript example, such as no `any`)
- The generic centered hero with a card under it (reads as "diseño 2018")
- AGENTS.md shown more than once on the page: one file carries the hero, Problem and Solution

## Picks

| # | Section | Picked | Not picked | Notes from the student |
|---|---|---|---|---|
| 1 | Nav | Round 1, B: lockup left, links in the middle, the main button right. Since round 3 its width follows D (1344px content, 48px gutters) so it lines up with the hero and the file | Round 1, A: the approved centered hero with a small output card under it, the "2018" look. C: split with text left and three stepped files in a sunk well | Whole-page notes from round 1: «parece muy, muy diseño 2018 ... añadir al fondo una textura de papel, muy, muy suave» (kept: body is `var(--wwa-bg) var(--wwa-paper)`); «Lo que no me gusta es el gráfico grande. No sé por qué tengo puntos arriba a la izquierda»; "the demo is a bit too specific ... maybe use typescript? use of any" |
| 2, 4, 5 | Hero, Problem and Solution | Round 3, **Solution · D one file** (canvas: https://drop.vitehub.dev/d/92rz29egww04/wwa-solution-d). The hero is text only and centered: headline at 60px, then the lede and buttons below it («i dont like thsi layout... can we put it below and centered?», 6 Dec; before that it was Hero B's split, headline left, lede and buttons right). Below it one sticky AGENTS.md sits beside the text through Problem and Solution and changes with the scroll over 8 steps: it grows 5 → 63 → 141 lines with the commits listed under it; the agent's commit adds package-lock.json and line 3 is marked skipped; at "Move what works toward the center." three tool steps (only-allow in `package.json`, vite-doctor, glosslint) each print real output and strike the rules they replace, 39, 38, then 37 lines. Every change animates with the scroll and runs backwards on the way up; reduced motion turns it off. On phones there is no sticky file: each step shows a still snapshot of it. No accent on the failure: the skipped line and the agent's commit are in ink | A, the replay: the agent hits the check and recovers, another wide code card close to the hero's look. B, levels: nested boxes from AGENTS.md in to the shared tool, takes a second to read. C, three rows: three lines on the page and no card, shows the result but not a tool running | «it is great as i scroll». He didn't want AGENTS.md shown more than once on the page. The hero decision, text only with no visual, was Fable's call after reviewing the first view. **Replaces** the earlier Hero row (round 1, B: a full-width card with AGENTS.md and the `npx eslint src` output under the hero) and the Problem row (round 2, B: a commit history on AGENTS.md on the `sunk` band). Their ideas live on in D: Hero B's layout, and Problem B's commit rows («can we make it look like github history commit or something?») now sit under the file |
| 17 | Principles | Round 6, **Principles · B Six rows**: the headline, then one row per principle with its name on the left and its sentence on the right (`500px 1fr`, 72px gap, so the sentences start at the left edge of the sticky AGENTS.md above), 24px row padding, a hairline above each row and none after the last, sentence max 640px. No drawing. "Read the manifesto" is an underlined accent text link 32px under the last row, in the sentence column, not a button next to the headline. Phone: name over sentence, 18/16px, 20px row padding, link left under the last row | A, prose beside the core: bold lead-ins in one column beside a sticky drawing, repeats the Problem/Solution split. C, bento around the core: six cards on a grey band, a card grid right before the Features cards | The student asked to build what Fable recommended (B). From the design review: the core-and-adapters drawing was dropped because it pictured one principle of six, and Features right after brings eleven covers; columns, hairlines and the manifesto link changed as above |

## Notes from a friend's review (Maxi's call, 5 Dec 2026)

Relayed from another session; Maxi's Wispr notes: https://notes.wisprflow.ai/shared/jhTeVbNCmbFVbB8rogp0KiKd0U5DaPOqnhQX0Br-c38

- "Put one line saying what each repo does next to its name. The names alone don't say anything." Done in prototype.md: Features is a 3 x 3 grid, each card the name plus one line.
- "Add a team section at the end, as usual for a landing page." Who builds this has no people yet; asked Maxi in Q-616.
- "Add an example that looks nicer, something visual that shows a tool working." For step 11: every Features and hero visual shows a tool running on real input (terminal output, a report), not a static description.
- "Maybe add undroid (undroid.run, Android in the browser)." Maxi said yes (Q-617, 5 Dec): first as an "also used" line; then Maxi said «nah, this is just another project!», so undroid is a tenth card in the Features grid. Maxi confirms with the friend in person.
