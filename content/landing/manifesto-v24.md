# Agents with Words

> [!NOTE]
> We are a GitHub org building tools for coding agents. This is how we build and the bar we hold ourselves to.

Wittgenstein wrote that the limits of our language are the limits of our world. Models are no different. A team and its agents share a world only when they share words, so we start with where those words live.

We see working with agents as five levels around the model. What you learn starts in your head. Over time, we improve by moving what works toward the center.

```
┌────────────── 5. Your head ──────────────┐
│  ┌─────────── 4. Your rules ──────────┐  │
│  │  ┌─────── 3. Your project ──────┐  │  │
│  │  │  ┌──── 2. Shared tools ───┐  │  │  │
│  │  │  │  ┌──────────────────┐  │  │  │  │
│  │  │  │  │                  │  │  │  │  │
│  │  │  │  │   1. The model   │  │  │  │  │
│  │  │  │  │                  │  │  │  │  │
│  │  │  │  └──────────────────┘  │  │  │  │
│  │  │  └────────────────────────┘  │  │  │
│  │  └──────────────────────────────┘  │  │
│  └────────────────────────────────────┘  │
└──────────────────────────────────────────┘
```

<ol>
<li value="5"><strong>Your head:</strong> unwritten knowledge you repeat every session.</li>
<li value="4"><strong>Your rules:</strong> instructions, skills, and memory. Each costs context every session.</li>
<li value="3"><strong>Your project:</strong> your team's data, settings, and decisions.</li>
<li value="2"><strong>Shared tools:</strong> checks, references, and services any team can install or call.</li>
<li value="1"><strong>The model:</strong> what it learned in training.</li>
</ol>

Levels 4 and 5 are not bad, but most teams stop there. What you repeat becomes a habit. While it stays in heads, each person and agent learns it alone. Moving a proven fix into your project or shared tools is how everyone agrees.

This organization improves the tools around levels 2 and 3: move proven fixes inward, load less context, define atoms, keep adapters thin, simplify the outer levels, and fix in public.

## Move proven fixes inward.

A fix in your head or a note is a good start. The problem is leaving it there. Write down what you repeat as a rule or memory, and it moves from level 5 to level 4. Once it works, turn it into a setting or check in your project at level 3. If other projects hit the same mistake, move it into a shared tool at level 2.

When a check fails, it returns a structured diagnostic that points to the fix. The agent corrects its work instead of guessing, and anyone reading that diagnostic knows what to change.

## Load less context.

Rules, skills, memory, and attached tools take up context even when you do not need them. Every file the agent reads adds more. Agents already read the files you work on. Level 4 rules should cover only what those files leave out, like a project's goal or tone. Skills come in two kinds. Rule skills say how things should be, so they belong at level 4. Workflow skills describe a job step by step and sit outside the five levels. All of it still uses context, so we measure the cost and you decide what to keep.

## Define atoms.

An atom is a small building block with a stable name, like a function in code. That name is one of the words a team shares with its agents. It means one thing, with no synonyms.

First, we define its inputs and outputs, like required fields or types. People and agents can use it without reading how it works inside. Then we add a short note that explains why it exists, says when to use it, and links related atoms. Unlike a level 4 rule, this knowledge does not load every session. Explicit knowledge is what the agent looks up, like the atom's note. Implicit knowledge arrives as a side effect. The agent checks its work, and a diagnostic shows what is wrong and points to the fix.

## Keep adapters thin.

When each atom works on its own, the rest stays small. We keep one shared core of atoms. Each system you work in gets a thin adapter that connects to that core. We put shared tools in one place so any agent can reach them. You can switch systems or agents without rebuilding your setup. The atoms and tools underneath do not change.

## Simplify the outer levels.

When an inner level improves, you can simplify the levels outside it. If a newer model understands intent better, you need to say less at level 5. Add a check to a shared tool or your project, and you can delete the level 4 rule and drop the reminder from your head. Rules written for today's quirks go stale eventually. Each time an inner level gets better, we clean up the outer ones. The atoms, checks, and diagnostics last because people use them too.

## Fix in public.

We cannot change level 1, and we do not design around a model's quirks. Our checks catch mistakes so agents fix their work today. Because we publish our atom definitions, diagnostics, and what we fix, we hope future models learn from them too.

---

We start with code because that is what we know. These ideas apply to anyone working with agents, in fields like research or medicine, and we want others to join us.
