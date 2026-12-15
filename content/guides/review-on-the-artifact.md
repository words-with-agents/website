---
navigation.group: V
title: Review on the artifact
description: Attach each correction to the exact part of the work it concerns. Check the revision against the source before closing the comment.
---

Review the artifact, the actual document, chart or page that will be used. Attach each comment to the part that needs to change. Name that part in words so the comment still makes sense if the layout changes.

## One comment, one change

Select the sentence, value or image. Give the expected result, the evidence for it and the limits of the edit. If the tool cannot attach a comment, name the file and page or sheet. Quote the text or mark the area on a screenshot.

For example, a chart of quarterly orders shows 48 for East. The East row in the Q3 sheet gives 42. A comment attached to that bar can specify the whole correction.

> Change East from 48 to 42 orders. Use the East row in the Q3 sheet. Correct the data behind the bar and update its label. Keep the other regions unchanged.

"East" identifies the same region after a sort. "The third bar" depends on the order in one version.

## Read the revision

Save the version under review. Compare it with the revision before closing the comment. For the sample chart, verify each part of the change.

| Inspect | Expected result |
| --- | --- |
| Data behind the chart | East has 42 orders for Q3. |
| Drawing and label | The bar reaches 42 on the scale and the label reads 42. |
| Other regions | North, South and West retain their values. |
| Total, if shown | The total falls by six. |

A corrected label alone leaves the chart inaccurate. If the same value appears elsewhere, [check each occurrence against the source](/guides/checks-over-reminders).

## Set the scope of feedback

Group related comments from the same version and send them together. Combine duplicate requests for the same change. A correction applies to the selected item unless the reviewer explicitly [extends the rule to future work](/guides/seven-ways-to-say-a-prompt).

## Keep comments attached across versions

An **anchor** records where a comment belongs. Store the original version with the anchor. Use a locator suited to the content.

- For text, save the selected words, a short passage on either side and the original position. Surrounding text distinguishes repeated phrases. The [W3C Web Annotation model](https://www.w3.org/TR/annotation-model/#text-quote-selector) defines a text quote selector.
- For an image, save the marked rectangle in the original image's coordinates and record the image dimensions. The [Media Fragments specification](https://www.w3.org/TR/media-frags/#naming-space) defines a way to address that rectangle.

Test the anchor by sorting the chart or inserting text above a selection. The comment should still point to the same item. If the selection disappears or several matches remain, show the original selection and ask the reviewer to locate it again.
