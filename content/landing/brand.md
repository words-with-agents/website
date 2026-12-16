---
version: alpha
name: Words With Agents brand
description: "Plain, dry and calm: warm paper neutrals, Geist, flat blocks, the Llull wheel seal, and one cobalt accent."
colors:
  primary: "#1853c6"
  main-action: "#1853c6"
  on-main-action: "#fbfbfa"
  ink: "#1c1c1a"
  muted: "#6b6b66"
  background: "#fbfbfa"
  surface: "#ffffff"
  sunk: "#f3f3f1"
  line: "#e4e4e0"
  accent: "#1853c6"
  dark: "#121211"
  dark-surface: "#1a1a19"
  dark-sunk: "#222220"
  dark-ink: "#ececea"
  dark-muted: "#a3a39d"
  dark-line: "#2c2c2a"
  dark-accent: "#84aefa"
typography:
  display:
    fontFamily: Geist
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: -0.02em
  h2:
    fontFamily: Geist
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.02em
  h3:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.02em
  lede:
    fontFamily: Geist
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  small:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.4
  mono:
    fontFamily: Geist Mono
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.5
rounded:
  sm: 4px
  md: 8px
  lg: 12px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  section: 88px
components:
  button-main:
    backgroundColor: "{colors.main-action}"
    textColor: "{colors.on-main-action}"
    rounded: "{rounded.md}"
    typography: "{typography.label}"
    padding: 12px 20px
  button-secondary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    typography: "{typography.label}"
    padding: 12px 20px
  button-main-on-dark:
    backgroundColor: "{colors.dark-accent}"
    textColor: "{colors.dark}"
    rounded: "{rounded.md}"
    typography: "{typography.label}"
    padding: 12px 20px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: 24px
  badge:
    backgroundColor: "{colors.sunk}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    typography: "{typography.mono}"
  note:
    backgroundColor: "{colors.sunk}"
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    typography: "{typography.small}"
  band-dark:
    backgroundColor: "{colors.dark}"
    textColor: "{colors.dark-ink}"
  card-on-dark:
    backgroundColor: "{colors.dark-surface}"
    textColor: "{colors.dark-ink}"
    rounded: "{rounded.lg}"
  note-on-dark:
    backgroundColor: "{colors.dark-sunk}"
    textColor: "{colors.dark-muted}"
    rounded: "{rounded.sm}"
---

# Words With Agents brand

Source: Llull wheel seal and warm-paper token system decided by Maxi on 5–10 December 2026 (`design/hero-academic`), updated on 10 December 2026 to match the cross-industry open reference positioning in `content/landing/product.md`, `story.md`, and `pages/homepage/prototype.md`.

## Overview

The page talks to anyone working seriously with AI agents — in software, sales, research, legal, or operations — who wants plain-language, durable guides without hype or vendor lock-in. The brand feels like a quiet, well-edited reference work: warm paper neutrals, flat 1px borders, plain Geist typography, the engraved Llull wheel seal (`VERBA · CVM · AGENTIBVS`), and one cobalt accent where the eye should go.

## Colors

Light mode is the default. Neutrals stay in warm grey (hue 106–107), never pure `#000` or `#fff` for text:

- **background** `#fbfbfa` (`--wwa-bg`) with subtle 5% warm paper grain (`--wwa-paper`) on `body` only.
- **surface** `#ffffff` (`--wwa-surface`) for cards, guide rows, and modals.
- **sunk** `#f3f3f1` (`--wwa-sunk`) for alternating bands, tags, and quiet panels.
- **ink** `#1c1c1a` (`--wwa-ink`) and **muted** `#6b6b66` (`--wwa-muted`).
- **line** `#e4e4e0` (`--wwa-line`) for 1px borders and hairlines.
- **accent / main-action** `#1853c6` (`--wwa-accent`), **on-main-action** `#fbfbfa`.
- **dark band** `#121211`, **dark-surface** `#1a1a19`, **dark-ink** `#ececea`, **dark-muted** `#a3a39d`, **dark-line** `#2c2c2a`, **dark-accent** `#84aefa`.

## Typography & Seal

- **Geist** for headings and prose; **Geist Mono** for step labels, status tags, tool names, and numbers (`tabular-nums`).
- **Seal (`brand/wwa-seal.svg`):** the Llull wheel engraving (`MENS`, `REGVLAE`, `OPVS`, `INSTRVMENTA` around the cobalt pivot) in a laurel, ringed by `VERBA · CVM · AGENTIBVS` and `MMXXVI`. Used whole at 120px or larger in the Hero.
- **Wheel mark (`brand/wwa-mark.svg`):** simplified wheel with cobalt pivot, used in the Nav, Footer, and favicon.

## Layout

Content width 1160px, prose and the hero text 860px, the lede 640px. Sections are 96px apart (64px under 880px). The hero is centered with its visual below. Prose sections and feature rows are two columns, text and visual, flipping sides row by row; below 880px every grid is one column and the nav links hide.

## Elevation & Depth

Flat. Depth comes from a 1px `line` border and a `sunk` or `surface` fill, and from the plain `surface` card sitting on the textured page. No shadows, no blur, no glass.

## Shapes

Marks are rectangles with a 0.5-unit corner radius, and dots. The page follows: 8px on buttons, 12px on cards and visuals, 4px on badges and chips. No pills, no circles except dots in a mark.

## Components

- **Main button** (`button-main`): cobalt fill, `on-main-action` text, label type, 8px radius. One per view. Text is "Follow on GitHub".
- **Secondary button** (`button-secondary`): background fill, ink text, 1px `line` border. The manifesto link sits here.
- **Cards and visuals** (`card`): `surface` fill, 1px `line` border, 12px radius, 24px padding.
- **Badges and chips** (`badge`): `sunk` fill, Geist Mono. The "stand-in" label on a placeholder visual is one.
- **Images:** no photos and no stock art. Visuals are real tool output (terminal text, diffs) in a `surface` card with Geist Mono, or a mark drawn on the grammar. Screenshots sit flat in a bordered card. No decorative dots, corner markers or abstract diagrams on a visual: each block or line in it must be something the tool printed or the copy names.
- **Icons:** none by default. Use a block or a dot from the mark grammar when a bullet is needed.

### Landing page sections

- **Nav:** the lockup (mark at 20px, then "Words With Agents" at 16px, Geist 600) on the left, three plain links in `muted`, `button-main` on the right. A 1px `line` bottom border on `background`.
- **Seal:** `brand/wwa-seal.svg`, picked by Maxi on 10 December 2026: a Llull wheel (MENS, REGVLAE, OPVS, INSTRVMENTA around the cobalt pivot) in a laurel, ringed by VERBA CVM AGENTIBVS and MMXXVI. It is an engraving, so the mark grammar's rules (blocks only, no circles, no strokes) don't apply to it. Use it whole, at 120px or larger; below that, use the wheel mark.
- **Hero:** centered. The seal above the headline, 200px (136px on phones). Display headline in `ink`, lede under it, then `button-main` beside `button-secondary`. Below, the visual: a `surface` card 640px wide with a `line` border, showing a rule struck out of AGENTS.md (a general TypeScript rule such as "no `any`", not a framework-specific one) and the check output that replaces it, in Geist Mono. The only accent is the check mark.
- **Problem:** two columns on a `sunk` band. Headline and prose left; visual right, a rules file and a diff in Geist Mono on a `surface` card. Inline code in `sunk` chips.
- **Solution:** centered statement in h2 weight, the lede below in `muted`, then a wide block drawing.
- **Principles:** two columns. The six principles as a plain run of paragraphs, each with its bold lead-in in ink. A text link to the manifesto in `accent`, underlined.
- **Features:** rows of text and visual, flipping sides. Each row starts with the library name in Geist Mono 600. Visuals are real or example tool output in `surface` cards; example output carries a "example project" badge. One `button-main` at the end.
- **Who builds this:** two columns on a `sunk` band, prose and a visual of the public repositories. Numbers in Geist Mono with tabular figures, with their caveat in the same sentence.
- **Final CTA:** the dark band. `dark` background, `dark-ink` headline, `button-main-on-dark`, the manifesto as an underlined text link in `dark-ink`. The visual sits in a `card-on-dark` with a `dark-line` border.
- **Footer:** the lockup, then links in `muted` Geist 14px on a `background` with a 1px `line` top border.

### CSS starter

```css
:root {
  --wwa-bg: oklch(0.988 0.001 106);
  --wwa-paper: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .33 0 0 0 0 .28 0 0 0 .05 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)'/%3E%3C/svg%3E");
  --wwa-surface: oklch(1 0 0);
  --wwa-sunk: oklch(0.964 0.003 106);
  --wwa-ink: oklch(0.226 0.004 107);
  --wwa-muted: oklch(0.526 0.008 107);
  --wwa-line: oklch(0.918 0.005 107);
  --wwa-accent: oklch(0.48 0.19 262);
  --wwa-on-accent: var(--wwa-bg);

  --wwa-dark: oklch(0.182 0.002 107);
  --wwa-dark-surface: oklch(0.217 0.002 107);
  --wwa-dark-sunk: oklch(0.251 0.004 107);
  --wwa-dark-ink: oklch(0.943 0.003 106);
  --wwa-dark-muted: oklch(0.714 0.009 107);
  --wwa-dark-line: oklch(0.292 0.004 107);
  --wwa-dark-accent: oklch(0.75 0.12 262);

  --wwa-sans: "Geist", ui-sans-serif, system-ui, sans-serif;
  --wwa-mono: "Geist Mono", ui-monospace, monospace;

  --wwa-radius-sm: 4px;
  --wwa-radius-md: 8px;
  --wwa-radius-lg: 12px;

  --wwa-space-xs: 4px;
  --wwa-space-sm: 8px;
  --wwa-space-md: 16px;
  --wwa-space-lg: 24px;
  --wwa-space-xl: 48px;
  --wwa-space-section: 96px;
}

body {
  margin: 0;
  background: var(--wwa-bg) var(--wwa-paper);
  color: var(--wwa-ink);
  font: 400 16px/1.5 var(--wwa-sans);
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3 { font-weight: 600; letter-spacing: -0.02em; text-wrap: balance; }
code, .mono { font-family: var(--wwa-mono); font-variant-numeric: tabular-nums; }
a { color: var(--wwa-accent); }
:focus-visible { outline: 2px solid var(--wwa-accent); outline-offset: 2px; }

.band-dark {
  background: var(--wwa-dark);
  color: var(--wwa-dark-ink);
  --wwa-accent: var(--wwa-dark-accent);
  --wwa-on-accent: var(--wwa-dark);
}
```

## Do's and Don'ts

- Do keep surfaces flat: 1px borders, no drop shadows, no gradients, no stock photos, no emoji.
- Do use one cobalt accent per view to draw the eye to the primary action and the three starter guides.
- Don't print "trusted by" strips, fake testimonials, or GitHub star banners.
- Don't lead with developer jargon (`evals`, `progressive disclosure`, `subagents`, `MCP`) in top-level headings.
