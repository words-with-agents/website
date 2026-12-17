---
name: wwa-guide
description: Write, revise or review an English Words With Agents guide in content/guides/. Use for a single passage, a new guide or an editorial pass across the library.
---

Write a guide as a short specification someone can use while working.

## State the rule

Open with the decision or requirement and when it applies. Define an unfamiliar term in that sentence if needed. A reader who stops after the first paragraph should know what to do.

Use direct verbs and name who acts. Reserve "must" for a real constraint. Give a default and the condition that changes it. Put the reason beside the rule when it helps the reader decide a borderline case. Keep tool limits, measured results and editorial recommendations distinct. Cite the source and scope of a measurement.

Use headings that name decisions, steps or checks. Put alternatives in a table and ordered actions in a list. Let the subject determine the sections.

## Demonstrate the rule

Give the smallest input and expected result that distinguish a correct choice from a plausible mistake. Label sample data and prompts. Keep them separate from reported events. Remove imagined scenes, invented conversations, rhetorical questions and claims about what the reader or an agent just did.

For example, "Choose the logo for the surface directly behind it" is a rule. "White card on a dark slide → dark logo" tests which surface counts. The example can change without changing the rule.

State how to verify the result, including a failure or exception when it changes the next action. Give enough detail to run a command, compare values or inspect an output.

## Check the edit

- Read the guide without its examples. The rules must still make sense. Check each expected result against the stated inputs. For a copyable prompt or file, use only the instructions the recipient will get.
- On a rewrite, preserve the decisions, exceptions, sources, attribution and working examples. Remove unsupported claims. Keep the slug, title and phase unless the assignment changes them.
- Use the frontmatter title as the page heading. Match examples to the labels and values in diagrams. For interactive illustrations, preserve the step IDs in `app/scenes.ts`.
- Check the rendered guide and its raw Markdown. Verify headings, links, images and copyable blocks in both. The README gives the site checks.

## Start from the template

For a new guide, copy [assets/template.md](assets/template.md) to `content/guides/<slug>.md` and replace all of its text. Its topic, files and numbers are samples. Its diagram is [assets/template/folder-vs-copy.svg](assets/template/folder-vs-copy.svg). Draw the guide's own in that style, save it as `content/guides/<slug>/<figure>.svg` and replace `[slug]` in the image path.

Keep its order when the subject allows it.

1. Open with the rule and when it applies.
2. Give each decision its own section: the claim, labelled sample data and one closing line that starts with `**Rule.**`. Use a blockquote only for a prompt the reader copies.
3. Say when the rule is not worth applying.
4. Work one sample case with counts before and after.
5. End with numbered steps, a short checklist and links to two neighbouring guides.

Leave out a part the subject has no use for.
