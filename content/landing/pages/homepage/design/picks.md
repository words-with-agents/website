# Design picks: homepage

## Never again

- A big abstract graphic in the hero
- Decorative dots or corner markers on visuals ("No sé por qué tengo puntos arriba a la izquierda")
- A framework-specific demo where a general one works (use a general TypeScript example, such as no `any`)
- The generic centered hero with a card under it (reads as "diseño 2018")

## Picks

| # | Section | Picked | Not picked | Notes from the student |
|---|---|---|---|---|
| 1–2 | Nav and Hero | B: headline on the left, lede and buttons at its bottom right, then a full-width card with AGENTS.md (line 5 "Never use any" struck) beside the `npx eslint src` output | A: the approved centered hero with a small output card under it, the "2018" look. C: split with text left and three stepped files (AGENTS.md, eslint.config.js, output) in a sunk well, which would repeat Problem's two-column shape | No notes on B. Whole-page notes: «parece muy, muy diseño 2018 ... añadir al fondo una textura de papel, muy, muy suave» (kept: body is `var(--wwa-bg) var(--wwa-paper)`); «Lo que no me gusta es el gráfico grande. No sé por qué tengo puntos arriba a la izquierda»; "the demo is a bit too specific ... maybe use typescript? use of any" |

## Notes from a friend's review (Maxi's call, 5 Dec 2026)

Relayed from another session; Maxi's Wispr notes: https://notes.wisprflow.ai/shared/jhTeVbNCmbFVbB8rogp0KiKd0U5DaPOqnhQX0Br-c38

- "Put one line saying what each repo does next to its name. The names alone don't say anything." Done in prototype.md: Features is a 3 x 3 grid, each card the name plus one line.
- "Add a team section at the end, as usual for a landing page." Who builds this has no people yet; asked Maxi in Q-616.
- "Add an example that looks nicer, something visual that shows a tool working." For step 11: every Features and hero visual shows a tool running on real input (terminal output, a report), not a static description.
- "Maybe add undroid (undroid.run, Android in the browser)." Maxi said yes (Q-617, 5 Dec): first as an "also used" line; then Maxi said «nah, this is just another project!», so undroid is a tenth card in the Features grid. Maxi confirms with the friend in person.
