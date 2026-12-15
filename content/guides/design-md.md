---
navigation.group: VI
title: How to write a design.md an agent can use
description: Keep design rules in one place. Give the agent enough information to choose the right file and check the result.
---

> Build a dark title slide for a deck that has to work offline.

You hand an agent a folder of logos. It picks the first file in the list, which has dark lettering and disappears into the slide background. You ask for the light version. That looks right in the preview, then turns into a broken image box when you open the exported deck on a laptop with no internet connection.

Two decisions failed. The surface behind the logo determines which asset fits. How the image enters the slide determines whether it travels with the exported file.

A `design.md` file writes those decisions down in plain Markdown. Keep it in one place your team controls, and point every assistant at that file.

## Pair each decision with the exact file

Start with a design task your team repeats every week. Look at the last mistake you had to fix by hand, and ask what the agent needed to know before it picked the wrong file.

For logos, tie the choice to the immediate surface behind the graphic. A white card sitting on a dark slide counts as a light surface. Filenames alone leave room for guessing, so list each variant beside the condition that selects it.

Copy this example and replace `<your-domain>` and the filenames with your own.

```md
# Design rules
Version 1, 2026-12-15

## Logos

Leave the logo out when the user asks for an unbranded document.
Use the wide logo by default. Use the square icon when the space is square or narrower than 80 px.

Check the surface directly behind the logo. A white card on a dark slide counts as a light surface.

| Placement | Light surface | Dark surface |
| --- | --- | --- |
| Cover, header, or footer | `logo-dark.svg` | `logo-light.svg` |
| Square badge or avatar | `icon-dark.svg` | `icon-light.svg` |

Fetch each file from `https://<your-domain>/brand/`.

When an editor needs a PNG, use `logo-dark.png` or `logo-light.png` from the same folder.

For any export that must work offline, download the image and embed it inside the document.
Set the wide logo to 32 px tall with at least 16 px of clear space on every side.
```

If your team shares `design.md` across chats and tools, keep the full base URL in the file so paths resolve anywhere. Point straight to the raw image files. SVG scales cleanly to any slide size, and PNG works in editors that do not accept SVG. Both formats survive an offline export once the image is embedded in the deck.

## Explain what colors and states mean

A list of hex codes tells an agent which colors are allowed. It still needs to know what each color stands for.

Suppose a team builds monthly budget charts showing planned and actual spend side by side. If `design.md` only lists slate, charcoal, and rust as a palette, an agent can assign them in a different order on every slide. Add a rule for each series to `design.md`.

- Show **planned spend** in light slate `#CBD5E1`, with the value printed on the bar.
- Show **actual spend within budget** in charcoal `#334155`.
- Show **actual spend over budget** in rust `#B45309`, paired with a short text callout so the warning stays readable in grayscale.

Cover the edge cases that show up in real charts and tables. Say how to mark a missing value (for example, print `N/A` and leave out the percentage change when there is no baseline to compare) and name one default font and body size so every slide starts at the same scale.

## Keep one source

Store `design.md` at one stable address or one canonical path in your repository. Put a version number and date at the top so you can tell which revision an agent read. If your site publishes an `llms.txt`, link to `design.md` there.

Point every assistant to that one copy through a [skill router](/guides/skill-packs). If the guide lives in your repository, replace the URL in this rule with its path.

```text
For slides, charts, or reports, read https://<your-domain>/design.md
and follow its rules and asset paths.
If you cannot read the file, stop and ask for it.
```

In a dedicated design assistant, drop the opening condition and start with "Before every design task". An assistant fetching a hosted guide needs web access, and reading a link will not update copies of assets already saved in an existing draft.

Check what else your tools append to the prompt. Presentation apps and chart tools often ship built-in theme instructions or template defaults. An old slide template can keep applying its own heading font or palette even after you update `design.md`. Inspect the template and the exported prompt before adding more reminders to the file.

[Hosted instructions](/guides/hosted-instructions) explains how to serve a Markdown guide over HTTP, handle caching, and test what an agent can fetch.

## Verify the guide on a fresh slide

Start by checking access. If you host `design.md` and the asset files online, open each URL in a private browser window without signing in. Confirm that you get Markdown and image files back. A sign-in wall can load without an error while returning an HTML login page, which breaks an agent's fetch silently.

Next, open a fresh session and send the prompt at the top of this guide. Ask the agent to report which version of `design.md` it read and which logo filename it picked. Export the finished deck, turn off the network, and open the exported file.

Change one thing at a time so you can tell which rule the agent followed.

| Change | Expected result |
| --- | --- |
| Start with the dark title slide | `logo-light.svg` (or `logo-light.png`) stays visible with the network off. |
| Place a white card behind the logo | The agent switches to `logo-dark.svg` (or `logo-dark.png`). |
| Ask for an unbranded slide | The slide has no logo. |
| Add an over-budget bar to a chart | The bar uses rust `#B45309` with a text callout. |
| Remove the baseline | The chart shows `N/A` and omits the percentage change. |

If the agent picks the right filename and the logo disappears offline, the selection table worked and the export step failed. Check whether the slide editor embedded the image or kept a link to the web. If the agent picks the wrong file, clarify the surface rule or table wording and run the check again in a fresh session.
