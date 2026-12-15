---
navigation.group: VI
title: How to write a design.md an agent can use
description: Keep the design rules in one place. Give the agent enough information to choose the right file and check the result.
---

> Make a dark Quiver cover slide for a presentation that has to work offline.

You give the agent a folder of logos. It picks the default one, which is almost black. You ask for the white version. It looks fine until you open the deck on a laptop with no internet connection.

Two decisions went wrong. The background determines which logo you need. The way you put the file in the deck determines whether it travels with the slide.

A `design.md` is a Markdown file where you can write down both decisions. Keep it at one address your team controls. Give each assistant a short instruction to read it.

## Put the file next to the decision

Start with a job someone on your team does often. Look at the last correction you made. What could the agent have seen before it picked the wrong file?

For a logo, look at the surface directly behind it. A white panel on a dark slide counts as a light background. The filename alone can mislead you. In [Quiver’s guide](https://quiver.dk/design.md), `quiver-logo.svg` is dark ink and `quiver-mark.svg` is indigo.

Here’s a short version you can adapt.

```md
## Choose a logo

If the user asks for neutral branding, leave the logo out.
Otherwise, use the full logo by default.
Use the symbol when the space is square.

| Space | Light background | Dark or indigo background |
| --- | --- | --- |
| Header or cover | [Ink logo][ink] | [White logo][white] |
| Square | [Ink symbol][mark] | [White symbol][reverse] |

On a light background, use the [indigo symbol][accent]
only when nothing else uses the accent color.

[ink]: https://quiver.dk/brand/quiver-logo.svg
[white]: https://quiver.dk/brand/quiver-logo-white.svg
[mark]: https://quiver.dk/brand/quiver-mark-ink.svg
[reverse]: https://quiver.dk/brand/quiver-mark-white.svg
[accent]: https://quiver.dk/brand/quiver-mark.svg

If the slide editor needs a PNG, use the matching file.

- [Ink logo](https://quiver.dk/brand/quiver-logo.png)
- [White logo](https://quiver.dk/brand/quiver-logo-white.png)

For an offline deck, download the image and embed it in the slide.
Keep the logo 24 pixels high with 12 pixels clear on every side.
```

Use full addresses so the links still work when someone pastes the guide into a chat. Link straight to each file. An SVG scales to any size. A PNG works in editors that need pixels. Either can work offline if the deck contains the image data.

## Explain what the colors mean

A palette tells the agent which colors it can use. It still has to decide what a green bar means.

Quiver uses steel blue `#6B8FB8` for orders a buyer has placed and green `#09B044` for suggestions. Mixing them up changes what the buyer thinks is on the way. On white, the green bars also need a dark outline and a label.

Pick a chart your team reads often. Give each series a name and a visual treatment. Say what to do when a value is missing. For example, leave out a trend arrow when there’s no previous period to compare.

## Keep one copy

Publish the file as Markdown at a stable address. Put the version inside the file so you can tell which one the agent read. If you have an `llms.txt`, link to the guide there.

A [skill router](/guides/skill-packs) tells an agent which instructions to read for a job. Give it one rule.

```text
For Quiver charts, dashboards or slides, fetch https://quiver.dk/design.md
and use its rules and linked files. If you can’t read it, ask for the file.
```

In a dedicated design assistant, replace the opening condition with “Before each design”. The assistant needs web access to fetch the guide. A link won’t update files it already has.

Check what the assistant actually receives. Some design tools append component instructions to the text you edit. A chart template can still tell the agent to draw a solid forecast after you’ve switched to a dashed line. Inspect the exported instructions and the template before you add another reminder.

[Hosted instructions](/guides/hosted-instructions) covers how to serve the file and test what an agent can fetch.

## Try it on the next slide

Open the guide and each image without signing in. Check that you get Markdown and images back. A sign-in page can also return a successful response.

Start a fresh session with the request at the top. Ask which version the agent read and which file it picked. Then open the exported deck with the network off.

| Change one thing | What you should see |
| --- | --- |
| Start with the dark cover | The full white logo stays visible offline. |
| Put a white panel behind the logo | The full ink logo appears on the panel. |
| Ask for neutral branding | The slide has no Quiver logo. |

If the agent picks the right logo and it disappears offline, the color rule worked. Check how the image got into the deck.
