---
navigation.group: IV
title: Check a design file by drawing it
description: Ask an agent to draw every value, logo and rule from your design files on one page. Read the problems first, then correct the files.
---

Before a team or an agent builds from a design file, ask an agent to draw it as a **design sheet**, one HTML page that shows every value, logo and rule in the files and lists what is missing or contradictory. A design file is text. A logo nobody placed, a color pair nobody can read and a rule nobody can test all look fine in it. Check the sheet, then correct the files. [How to write a design.md an agent can use](/guides/design-md) covers what the file should say.

![A design file with five lines beside its sheet. The sheet lists two failed checks first, shows a logo that disappears on the dark background, marks motion as not defined and draws the button rule followed and broken.](/guides/design-sheet/file-vs-sheet.svg)

## Draw from the files

Build every sample from the design's own stylesheet. A value typed again into the page can differ from the one the product uses, and then the sheet is wrong where nobody will look. When two files give one name different values, draw both.

In this sample, `design.md` sets `accent` to `#1853C6` and `theme.css` sets `--accent` to `#1D4ED8`.

| Sample sheet | What the reader learns |
| --- | --- |
| One accent swatch, typed from `design.md` | Nothing. The page looks right and the product uses another blue. |
| Two accent swatches, each labelled with its file | The files disagree and one is out of date. |

**Rule.** Draw each sample from the design's files and show both values when two files disagree.

## Keep the gaps on the page

Give every sheet the same sections in the same order. Use Checks, Logos, Colors, Type, Shapes and spacing, Motion, Components, Rules and One screen. When the files say nothing about a section, keep its heading and write "Not defined". Do the same for a component state with no value. An agent that fills a gap with a likely value hides what the reader came to find.

This sample design gives a button its default and hover colors and gives no durations.

| Sample section | On the sheet |
| --- | --- |
| Components, button | Default and hover are drawn. Focus and disabled read "Not defined". |
| Motion | The heading stays. The body reads "Not defined". |

The gaps follow the format. [Google's `DESIGN.md`](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md) keeps values in structured blocks and rules in prose, with a state written as a name such as `button-primary-hover`. A [Tailwind theme](https://tailwindcss.com/docs/theme) or a [design tokens file](https://www.designtokens.org/tr/2025.10/format/) holds values and no rules. Free prose holds rules and few values. None of the four has a field for which logo goes where.

**Rule.** Keep every section and state on the page and write "Not defined" where the files are silent.

## Draw every pairing

A logo rule joins a file to a background, and a color has one value per mode. Draw every logo file on every color the design uses as a background, and draw the modes side by side. The pairings no rule covers then sit beside the ones the rules got right.

This sample has two logo files and three backgrounds, which gives six drawings.

| Sample logo | Page `#FFFFFF` | Card `#F3F3F1` | Dark page `#121211` |
| --- | --- | --- | --- |
| `logo-dark.svg` | Visible | Visible | Disappears |
| `logo-light.svg` | Disappears | Disappears | Visible |

Three of the six drawings show nothing. A rule such as "Use `logo-light.svg` on dark surfaces" accounts for them, and the sheet quotes it beside the row. Without a rule, each file goes on the failed list as a logo no rule mentions.

**Rule.** Draw each logo on each background and each value in each mode, including the pairings no rule covers.

## Quote each rule and draw it twice

Count as a rule every instruction to the builder and every sentence with "always", "never", "only" or "no". Number the rules in file order and quote each word for word. A paraphrase shows the agent's reading of the sentence, and a builder gets the sentence. Draw the rule once followed and once broken. Put the word "Broken" inside the broken drawing so a copy of the picture keeps its label.

| Sample rule | On the sheet |
| --- | --- |
| R1 "One filled button per view." | A view with one filled button, and a view with two marked "Broken" |
| R2 "Search your changes for typed colors before you report." | Not drawn. The rule is about process. |
| R3 "Keep the page calm." | To look at. The rule gives no value to test. |

**Rule.** Quote every rule, draw it followed and broken, and give the reason when a picture cannot show it.

## Read the problems first

Open the sheet with a Checks section in two lists. "Failed" holds what the files or the page can settle. "To look at" holds what a person must decide.

| Check | List |
| --- | --- |
| A text and background pair a component or rule states is under 4.5:1 in any mode | Failed |
| One name has different values in two files | Failed |
| No rule mentions a logo file | Failed |
| A rule names a file missing from the folder | Failed |
| A font does not load under the name the design gives | Failed |
| A text and background pair the design never states | To look at |
| A name appears in one file only | To look at |
| A state or a section reads "Not defined" | To look at |
| A rule gives no value to test | To look at |

Compare contrast without rounding. Gray `#767676` on white is 4.54:1 and passes. `#777777` on white is 4.48:1 and fails. The 4.5:1 minimum comes from [WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), which lowers it to 3:1 for large text and exempts logos and inactive controls.

A person reads the sheet once. If the design files live in a repository, also run the first two checks there on every change. [Checks over reminders](/guides/checks-over-reminders) explains how to test a comparison before relying on it.

**Rule.** List the problems before the samples and separate what the page can settle from what a person must decide.

## When to read the file instead

A sheet costs time. An agent took 4 to 15 minutes to draw one in the eight runs behind this guide, and the page is several times longer than the files. Read the file when the whole design fits on one screen. Draw the sheet when values and rules sit in different files, when the design has two modes, or before a second team or agent starts to rely on it.

| Sample design | Choice |
| --- | --- |
| Five colors, one font and one logo in one file | Read the file |
| A design file, a stylesheet with two modes and four logo files | Draw the sheet |
| A stylesheet with hundreds of variables | Draw one group at a time. Start with the colors used for text and backgrounds. |

**Rule.** Draw the sheet once a design spans two files or two modes, and one group at a time when it is large.

## Count what a sheet found

The prompt below ran in December 2026 on the design of [Drop](https://github.com/vite-hub/drop), an open-source tool for sharing what an agent made. The folder held Drop's stylesheet, its three logo files and a `DESIGN.md` written for this test. [Open the sheet the agent drew](/guides/design-sheet/drop-design-sheet.html){external}.

![Part of Drop's design sheet. Two logo files are each drawn on five backgrounds in light and dark mode, with the contrast of the wordmark under each tile. On half of the tiles the wordmark disappears.](/guides/design-sheet/drop-logos.png)

| Count | On Drop's sheet |
| --- | --- |
| Named values | 95 |
| Rules quoted | 37, of which 20 are drawn followed and broken |
| Logo drawings | 30, from 3 files on 5 backgrounds in 2 modes |
| Failed | 3 lines covering 6 problems |
| To look at | 8 lines |

The failed lines name one stated text pair at 4.34:1 in light mode, three logo files no rule mentions and two font names the font host serves under other names. Google's `lint` command reports the same pair on this file as a warning. It has no check for logo files or font names.

The logo drawings show what the missing rule costs. The wordmark in `logo-dark.svg` measures 1.09:1 on the light page and 18.10:1 on the dark one. "Dark" in the filename means the background, and no sentence in the files says so.

Two earlier wordings of the prompt reported the same six problems on the same folder. The three runs counted 54, 34 and 37 rules. Compare the lists between runs and ignore the totals.

An earlier version of these instructions also drew three public open-source designs. Those sheets are not published.

| Design kept as | Named values | Rules |
| --- | --- | --- |
| A `DESIGN.md` and a stylesheet | 36 | 55 |
| Two prose files and a stylesheet | 56 | 110 |
| Three stylesheets | 995 | 0 |

None of the three had a rule for where its own logo files go. In the first, the design file and the stylesheet gave different accent colors and different fonts.

**Rule.** Trace each failed line to a value or a sentence in the files before changing anything.

## Make the sheet

1. Put the design file, the stylesheet and the logo files in one folder.
2. Give an agent the prompt below with the folder's path in place of `<design folder>`.
3. Open the page. Read "Failed", then "To look at".
4. Correct the files and leave the page alone.
5. Run the prompt again and compare the two lists.

```text
Read every file in <design folder>: the design file, the stylesheet and the logo files.
Build one HTML file, design-sheet.html, that shows what those files say and nothing else.
Put the stylesheet and the logos inside the file. It may load only the fonts the design names.

1. Paste the stylesheet unchanged and draw every sample with its variables. Never retype
   a value. A value with no variable gets one, declared once. If two files give one name
   different values, draw both and label each with its file.
2. Use these sections in this order: Checks, Logos, Colors, Type, Shapes and spacing,
   Motion, Components, Rules, One screen. Keep a section the files say nothing about
   and write "Not defined" in it.
3. Draw every logo file on every color the design uses as a background, in every mode.
4. Draw every mode side by side. You may copy a mode's block under a class to do it.
   Where a name has a value in one mode only, write "No value" in the other.
5. Draw each component in its default, hover, focus and disabled state. Write
   "Not defined" for a state the files give no value for.
6. A rule is an instruction to the builder, or a sentence with "always", "never", "only"
   or "no". Number the rules R1, R2 and so on in the order the files give them. Quote each
   word for word. Draw it followed and broken, with the word "Broken" inside the broken
   drawing. If a picture cannot show it, write "Not drawn" and the reason.
7. Build One screen only from pieces the sections above show.
8. In Checks, list under "Failed": a text and background pair a component or a rule
   states that is under 4.5:1 in any mode, compared without rounding and shown to two
   decimals; a name with different values in two files; a logo file no rule mentions;
   a rule that names a file missing from the folder; a font that did not load under the
   name the design gives. List under "To look at": a pair the design does not state,
   a name in one file only, an undefined state, a section that reads "Not defined",
   a rule with no value to test. Put names that share one problem on one line.

Do not fix the design. Open the page and fix what overlaps or is cut off. Reply with
the counts of named values, rules, logo files, failed checks and checks to look at.
Count each name once.
```

Test the sheet before trusting it.

- **Does a sample follow the file?** Pick three values on the sheet and find each one in the files.
- **Is every rule there?** Search the files for "never" and "only" and find each sentence under Rules.
- **Did a silent section fill up?** A section the files never mention reads "Not defined".

**Rule.** Correct the files and draw the sheet again until "Failed" is empty and each line under "To look at" has a decision.

Write the file with [How to write a design.md an agent can use](/guides/design-md) and send corrections as [comments attached to the part they concern](/guides/review-on-the-artifact).
