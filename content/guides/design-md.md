---
navigation.group: VI
title: How to write a design.md an agent can use
description: Match each design rule to a file, give every assistant the same source and verify the exported result.
---

Keep design rules in one Markdown file called `design.md`. For each decision, state when the rule applies, which file or value to use and how to check the result. Give every assistant the same address for the file.

## Choose a logo by placement and background

Use the surface directly behind the logo to choose its color. A white card on a dark slide takes a dark logo. Use the available space to choose the shape. An unbranded document takes no logo.

The sizes and filenames below are examples. Replace the domain, measurements and filenames with your own.

```md
# Design rules
Version 1, 2026-12-15

## Logos

Omit the logo on unbranded documents.
Use the icon if the space is square or narrower than 80 px.
Use the wide logo everywhere else. Set it 32 px high.
Leave at least 16 px of clear space on every side.

| Shape | Light surface behind the logo | Dark surface behind the logo |
| --- | --- | --- |
| Wide logo | logo-dark.svg | logo-light.svg |
| Icon | icon-dark.svg | icon-light.svg |

Append the filename to `https://<your-domain>/brand/`.
If the editor requires PNG, replace only the .svg extension with .png.
For offline use, download the file and embed the image in the document.
```

Include the full address of the asset folder so the same instructions work outside the repository. Provide a matching PNG for each SVG if the editor requires it. Either format works offline when the exported file contains the image data.

## Define what each color means

Assign a color to a named state. Specify a label or another visible cue when the distinction must survive printing in grayscale. Define how to display missing data and set a default font and size for labels.

For the budget example, add this table to `design.md` under `## Budget charts`.

| State | Display |
| --- | --- |
| Planned spend | Light slate `#CBD5E1` with the planned amount on the bar |
| Actual spend within budget | Charcoal `#334155` with the actual amount |
| Actual spend over budget | Rust `#B45309` with the actual amount and an "Over budget" label |
| No planned amount | Mark the plan `N/A`. Show the actual amount without a budget classification or percentage change. |

## Point assistants to one source

Publish the file as Markdown at a stable URL or choose one path in the repository. Put the version and date at the top. Link to it from `llms.txt` if the site has one.

Give a [skill router](/guides/skill-packs) a rule that names the tasks it covers. Replace the placeholder with the host or substitute the repository path for the full URL.

```text
For slides, charts or reports, read https://<your-domain>/design.md
and follow its rules and asset paths. If you cannot read it, stop and ask for the file.
```

In a dedicated design assistant, apply the rule to every design task. A hosted file requires web access. For public files, open each URL in a private window without signing in. Check that the guide returns Markdown and each asset returns an image. A sign-in page can also return HTTP 200. [Hosted instructions](/guides/hosted-instructions) covers access, caching and version checks.

## Verify the exported file

Use a fresh session. Ask the assistant to identify the version it read and the filename it selected. Request a dark title slide for offline use. Start with a 240 × 64 px slot in an editor that accepts SVG. Keep each change for the next row.

| Test | Expected result |
| --- | --- |
| Export a dark title slide and open it offline | The embedded `logo-light.svg` stays visible. |
| Put a white card behind the logo | The file changes to `logo-dark.svg`. |
| Make the slot square | The file changes to `icon-dark.svg`. |
| Switch to a PNG-only editor | The file changes to `icon-dark.png`. |
| Request an unbranded slide | The slide contains no logo. |

Check the budget rules separately.

| Test | Expected result |
| --- | --- |
| Set planned spend to 100 and actual spend to 120 | The actual bar is rust and carries the "Over budget" label. |
| Remove the planned amount | The plan reads `N/A`. The chart shows the actual amount without a warning or percentage change. |

If the file choice is wrong, compare the effective instructions and template defaults with the rule. If the correct image disappears offline, check whether the editor saved a web link. Updating `design.md` does not replace images already embedded in a draft.

To check every value, logo and rule in the file at once, [ask an agent to draw it as a design sheet](/guides/design-sheet).
