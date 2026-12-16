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

## Do's and Don'ts

- Do keep surfaces flat: 1px borders, no drop shadows, no gradients, no stock photos, no emoji.
- Do use one cobalt accent per view to draw the eye to the primary action and the three starter guides.
- Don't print "trusted by" strips, fake testimonials, or GitHub star banners.
- Don't lead with developer jargon (`evals`, `progressive disclosure`, `subagents`, `MCP`) in top-level headings.
