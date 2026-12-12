---
phase: V
title: Seven ways to say a prompt
description: Read a prompt or a review one sentence at a time. Decide what to change today, what to carry forward, and what still needs an answer.
---

"Give Tuesday two lines."

You leave that comment on a draft of the café's opening hours. The agent fixes Tuesday. Next week it gives every day two lines.

What would you have liked it to remember?

## One table, seven ways

Take the table by the window. There's a ring on it just the size of your cup.

**Essence.** What makes it a table? For our purposes, it's a raised surface you can set things on. "Oak" tells you what it's made of. Swap the oak for glass and you still have a table.

**Accident.** There's the ring. You could sand it out and still have the same table. In this sense an accident is a feature the thing can lose. You might even have put the ring there on purpose.

**Potency.** Four of us are sitting here. There's a leaf tucked under the top. This table can seat six.

**Act.** You pull out the leaf and two friends join us for lunch. A capacity the table had all morning is now in use.

Look up from the table for the last three. You need the people around it.

**Habit.** Every time you sit down, you put your keys in the ring. After a while your hand goes there on its own.

**Law.** The owner puts up a sign. "Please leave the tables where they are." She's arranged them so everyone has a clear path to the door.

**Prudential exception.** The front door jams. The owner asks us to move our table so everyone can get out through the courtyard. The very reason for leaving the table alone is now the reason for moving it.

Tomorrow, with the door fixed, would you move it again?

## Three questions for an agent

We borrowed these distinctions from Aristotle and Thomas Aquinas. The café, the choice of seven and the questions below are our way of applying them to work with agents.

Read each sentence separately. The same sentence can answer more than one question.

1. **What has to survive the edit?** Use essence and accident to separate the purpose from a detail you can change. People must be able to tell when they can come in. How many lines that takes depends on the sign.
2. **What's possible and what's already true?** Potency and act give us a way to ask for evidence. A display that can show two lines might still be showing one. Look at the draft. A suggestion to try something leaves the decision open.
3. **How far does the instruction reach?** A habit gives you a clue about someone's preference. Look for it in separate jobs. A rule needs someone with authority to state where it applies. An exception needs the rule, the particular case and the reason. If you're missing permission to depart from a rule, ask.

## Back to Tuesday

Imagine you run the café. You give the agent this prompt.

> Draft the door sign for Monday through Wednesday this week. We open from 08:00 to 18:00 each day, except for a break on Tuesday from 12:00 to 14:00. The display fits 16 characters per line. Keep the times in HH:MM format. Use one line per day so people can read the hours at a glance. Show me the draft before it goes up.

The draft comes back with `Tue 08:00–18:00`. It fits. At one o'clock on Tuesday, someone who read it will be standing outside a locked door.

An agent that spots the conflict early can ask, "I can't fit both Tuesday time ranges on one line. May I give Tuesday two lines this week?"

If you catch it in review, you can leave this comment on the line.

> Give Tuesday two lines this week. One line hides the lunch break. We might buy a wider display next month.

1. **"Give Tuesday two lines this week."** This is both a detail of the layout and an exception the owner has authorized. Keep the one-line rule for the other days.
2. **"One line hides the lunch break."** Here's the reason. Two time ranges alone take 22 characters. Squeezing the day onto one line cost us the very thing the sign was meant to tell us.
3. **"We might buy a wider display next month."** That's a possibility. Keep working with the 16 characters we have.

The revised draft should read like this.

```text
Mon 08:00–18:00
Tue 08:00–12:00
Tue 14:00–18:00
Wed 08:00–18:00
```

Now try a shorter version of the review. "Use two lines on Tuesdays." What happens next Tuesday if the café stays open through lunch?

That shorter instruction has lost both the time limit and the reason. Try "Give this Tuesday two lines to show the break." Next Tuesday, one line will do.

If you want to keep something for next time, keep a check. **Pick a time inside each break and see whether the sign says you're open.** At 13:00 the first draft says yes. The revision says no.

## Try it on a code review

> Rename `tmp` to `row` in this loop. Our other importers usually skip blank rows. Could we do that here?

Make the rename. Check the other importers. If three share the same piece of code, you've found one decision about blank rows. Now look at the format this importer reads. Suppose a blank row ends a group of orders. Skipping it would merge two groups.

> I renamed the variable. In this file a blank row separates groups of orders. Did you mean to skip only repeated blank rows?

Until you have an answer, leave the grouping alone. A question about a habit can sound very much like an instruction.

For the next review, [pin the comment to the work](./review-on-the-artifact.md). When the same mistake keeps coming back, [turn the correction into a check](./checks-over-reminders.md).

## Where the distinctions come from

*Adapted for Words With Agents from Fran's guide, Grill Me Aquinas.*

- Aristotle distinguishes what a thing is in its own right in [Metaphysics VII.4](https://classics.mit.edu/Aristotle/metaphysics.7.vii.html#135), discusses accident in [V.30](https://classics.mit.edu/Aristotle/metaphysics.5.v.html#1014) and explains potentiality and actuality in [IX.6](https://classics.mit.edu/Aristotle/metaphysics.9.ix.html#219).
- Thomas Aquinas treats habit as a disposition in the [Summa Theologiae I–II, q. 49, a. 2](https://www.newadvent.org/summa/2049.htm#article2). His account of [law in I–II, q. 90, a. 4](https://www.newadvent.org/summa/2090.htm#article4) includes reason, the common good, authority and promulgation. A café sign is a small analogy.
- For equity, the idea behind our prudential exception, see Aristotle's [Nicomachean Ethics V.10](https://classics.mit.edu/Aristotle/nicomachaen.5.v.html#654) and Aquinas on [equity in II–II, q. 120, a. 1](https://www.newadvent.org/summa/3120.htm#article1) and [what to do in doubt in I–II, q. 96, a. 6](https://www.newadvent.org/summa/2096.htm#article6).
