---
phase: V
title: Review on the artifact
description: Put your comment on the exact sentence, number or picture you want the agent to change.
scene:
  drawing: Review
  steps:
    - “Change it to 42.” Which bar did you mean?
    - Pin the comment to East. The Q3 sheet says 42 orders.
    - Check that East fell from 48 to 42 and the other bars stayed put.
---

You’re looking at a chart. The agent is looking at a chat message that says “The third one is wrong.”

You mean the third bar. It could also mean the third chart, the third slide or the third version of the file.

The artifact is the thing you’re reviewing. It might be a chart, a contract or a working page. **Start there.** Open the result and point to the part that needs attention.

## One comment, one change

Imagine the chart shows orders by region. The East bar says 48. You have the Q3 spreadsheet open beside it. The row for East says 42.

Select the bar and leave this comment.

> East had 42 orders in Q3. See the East row in the Q3 sheet. Check the data behind the bar and update the label too. Keep the other regions as they are.

The pin says where. The comment says what to change and how to verify it. If the agent sorts the chart later, the name “East” still means something.

No pins in your app? Quote the exact line, name the file and give the page or sheet. A screenshot with a circle around the bar works too.

## Read the revision

A chart can say 42 and still draw a bar that reaches 48. Compare the two versions side by side.

1. **Check the source.** Is the value for East 42 in the data the chart reads?
2. **Check the picture.** Did the bar get shorter? Does its label agree?
3. **Look around it.** Did the other three values stay the same? If the chart shows a total, did it fall by six?

Close the comment when you can see the fix. If a number appears in several places, [check them against the same source](./checks-over-reminders.md).

## When you have several comments

Mark each place while you read. Give the agent the comments together so it can see which edits belong together. Keep a copy of the version you reviewed.

Suppose two comments ask for the same change to the same chart. That’s one correction. It tells you very little about what to do on the next chart.

If you do want a rule to carry over, say where it applies. [Seven ways to say a prompt](./seven-ways-to-say-a-prompt.md) shows how a useful one-off correction can turn into an awkward habit.

## What happens when the page moves?

Imagine you’ve highlighted “over 20 seats” in a pricing document. Someone adds a paragraph above it. Your highlight now belongs farther down the page.

A review tool needs a way to find the same words again. Developers call that an **anchor**.

For text, save the selected words and a few words on either side. The surrounding words help when “over 20 seats” appears twice. Save the original position and the version too. The [W3C Web Annotation model](https://www.w3.org/TR/annotation-model/#text-quote-selector) describes this as a text quote selector.

For an image, save the marked area in the original image’s coordinates. Record the version and the size of the image. The [W3C Media Fragments specification](https://www.w3.org/TR/media-frags/#naming-space) explains how to identify a rectangle.

If the next version removes the sentence or crops away the bar, show the original selection and ask the reviewer where the comment belongs. Guessing can turn a good correction into a new mistake.

## Try moving the bars

Sort the chart alphabetically. East comes first. Which comment can you still use, “the third one is wrong” or “East had 42 orders in Q3”?

That’s a quick way to test your own feedback. Read the comment after the work moves.
