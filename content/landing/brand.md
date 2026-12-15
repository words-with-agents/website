---
version: alpha
name: Words With Agents brand
description: "Plain, dry and calm: warm neutrals, Geist, flat blocks and one cobalt accent."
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
    fontSize: 60px
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: -0.02em
  h2:
    fontFamily: Geist
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.1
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
    lineHeight: 1.5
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
    fontSize: 14px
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
  section: 96px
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

Source: `DESIGN.md` and `brand/marks.mjs` in the `wwa-brand` worktree (a draft, converted without an extraction; no live site exists yet), the Voice and Who they become of `content/landing/story.md`, and `content/landing/pages/homepage/prototype.md`. Confirmed on the hero of `content/landing/pages/homepage/wireframe.html`, rendered in `content/landing/brand/hero.html`.

Decided by Maxi on 5 December 2026: one cobalt for the org and every library; libraries are told apart by their mark, not by color. The org mark was "levels"; on 10 December 2026 Maxi replaced it with the wheel (`brand/wwa-mark.svg`), drawn from the seal's Llull wheel, and picked it for the nav, the favicon and the avatar. The social card (`brand/wwa-social.png`) carries the seal.

## Overview

The page talks to a developer who hands work to a coding agent and wants to stop re-reading every diff. The brand should feel like their project after the checks are in place: quiet, dry and sure, with nothing to prove and nothing shouting. It is spacious and warm-neutral, set in plain type, with flat blocks and a single cobalt block where the eye should go. When no token applies, say less: ink first, one accent at most, no decoration.

## Colors

Light mode is the default. Every value below is the sRGB hex of the OKLCH token in the CSS starter, which is the source of truth.

- **background** `#fbfbfa` (`--wwa-bg`): the page, under a paper texture (`--wwa-paper`): fractal noise in warm grey at 5% alpha, tiled at 240px. Only the page background carries it; cards, bands and buttons stay plain. Raise it above 5% and it reads as dirt, not paper.
- **surface** `#ffffff` (`--wwa-surface`): cards, code panels, the stand-in visuals. A surface fill, never a text color.
- **sunk** `#f3f3f1` (`--wwa-sunk`): wells, chips, badges, the logo tile, alternate bands.
- **ink** `#1c1c1a` (`--wwa-ink`): all text and every ink block of a mark.
- **muted** `#6b6b66` (`--wwa-muted`): secondary text and captions.
- **line** `#e4e4e0` (`--wwa-line`): 1px borders and dividers.
- **accent / primary / main-action** `#1853c6` (`--wwa-accent`): cobalt, hue 262. One accent block in a mark, links, the focus ring and the main button. These three tokens share one value on purpose.
- **on-main-action** `#fbfbfa`: text on the main button. It is the page background, not `#fff`.
- **dark** `#121211`, **dark-surface** `#1a1a19`, **dark-sunk** `#222220`, **dark-ink** `#ececea`, **dark-muted** `#a3a39d`, **dark-line** `#2c2c2a`, **dark-accent** `#84aefa`: the dark tokens. The final CTA band and any dark theme use them. Light mode stays the default.

Neutrals carry hue 106 to 107, a slight warm grey. Status colors (ok, warn, error) are separate tokens and never color a mark; the page has none yet.

## Typography

Geist for text and Geist Mono for wordmarks, code, commands and numbers. Both are variable fonts under SIL OFL 1.1. This page loads them from Google Fonts; the docs sites self-host them from `public/fonts`.

- **display** (60px, 600, -0.02em, `text-wrap: balance`): the hero headline only.
- **h2** (40px, 600): section headlines.
- **h3** (20px, 600): feature names, principle names. A library name in a heading is Geist Mono 600, in lowercase as on npm.
- **lede** (19px, muted-ink): the line under a headline.
- **body** (16px/1.5), **small** (14px): paragraphs and captions. Never below 12px.
- **label** (14px, 600): buttons and nav links.
- **mono** (14px, 500): commands, package names and numbers, with `font-variant-numeric: tabular-nums`.

The org name is "Words With Agents" in Geist 600, title case, never drawn as outlines in another face.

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

- Do build every library mark on the grammar: 16 x 16 units; flat rectangles (0.5-unit radius) or dots on even units; blocks never touch, with at least 2 units between any two; at most 9 blocks; at most one block in the accent and the rest ink; ink covers 30 to 65% of the box. Run `node brand/marks.mjs` in the `wwa-brand` worktree to check.
- Do use the org mark as the logo: the wheel mark (a rim, the MENS ring, four diagonal dividers, four diamonds and a cobalt pivot, `brand/wwa-mark.svg`) with "Words With Agents" in Geist 600. It is the one mark drawn from the seal rather than on the block grammar; library marks stay on the grammar. Mark height is the wordmark cap height x 1.6, and the gap is half the mark height.
- Do use one accent per view, and use it for the one thing the eye should find.
- Do write library names in Geist Mono 600, lowercase, exactly as on npm.
- Do keep the copy plain, specific and dry. One plain sentence beats two.
- Don't use pure grey, `#000` or `#fff` for text. Neutrals stay at hue 106 to 107; text is `ink`, `muted` or `on-main-action`.
- Don't put `muted` text on `sunk` at sizes under 14px, and don't use `accent` text on `dark` (use `dark-accent`) or `dark-accent` on a light surface.
- Don't draw a library mark with strokes, outlines, gradients, shadows, diagonals or letterforms, and don't put it in a circle, a gradient or a tile with a shadow. The only tile is `sunk`.
- Don't use a second accent, status colors on a mark, gradients, glassmorphism, shadows, emoji or stock photos.
- Don't print a "trusted by" strip, testimonials or stat rows; the story has none to show.
- Don't use movement slogans or the words in the Voice avoid list of `story.md`.

### Prompt for any agent

> Design for Words With Agents, an open-source org for developers who work with coding agents, so the feel is calm, dry and plain, like a project that says no on its own. Light mode is the default on warm neutrals (page `#fbfbfa`, cards white, wells `#f3f3f1`, text `#1c1c1a`, secondary `#6b6b66`, borders `#e4e4e0`, never pure grey, `#000` or `#fff` for text), with one cobalt accent `#1853c6` for the main button, links and focus, and `#84aefa` on the dark band. Type is Geist (headings 600, -0.02em, balanced) and Geist Mono for commands, numbers and library names in lowercase. Everything is flat: 1px borders, 8px buttons, 12px cards, no shadows, gradients or photos. Visuals are blocks on a 16-unit grid with 2-unit gaps and at most one accent block; the logo is the wheel mark (an ink ring with diagonal dividers, diamonds and a cobalt pivot, from the seal) next to "Words With Agents" in Geist 600. Use the CSS starter in `content/landing/brand.md` and the copy from the page's `prototype.md` word for word.
