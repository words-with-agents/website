---
navigation.group: III
title: How to make a good MCP server
description: Start from what someone asks the agent to do. Your API can stay as it is.
---

A teammate messages you during a release. “Can you turn off the checkout flag in production?”

You’re in the middle of a fix, so you ask the agent to handle it through your feature-flag MCP server. What does it find?

If you built the server from your API, it finds `GET_environments`, `listToggles`, `getToggleById`, `patch-toggle` and `check_rules`. Five tools, and none can turn off a flag by name. The agent has to find the environment’s ID, search for the right toggle and build the patch itself, every time.

So don’t build the server from your API. **Build it from the request.**

## One action for one job

Write down what people ask for, in their words. “Which flags are on in production?” “Turn off a flag.” For a server with a handful of jobs, each one becomes a tool.

```text
Don’t: one tool per API endpoint
  GET_environments
  listToggles
  getToggleById
  patch-toggle
  check_rules

Do: one tool per job people ask for
  find_flags   which flags exist, and are they on or off?
  set_flag     turn one flag on or off in an environment
```

Inside `set_flag`, your code checks who can change flags, finds the flag, saves the new state and posts the notice. Those steps run in one order every time, and you can test them like any function.

Don’t add a tool for everything. Many MCP clients send every tool’s name, description and fields to the model on every turn, even when the agent uses none of them.

[is-mcp-ok](https://ismcpok.dev) checks a tool list and estimates its size. It puts these two tools at about 685 tokens and the five API-shaped ones at 353, because those describe almost nothing. That’s a fair price for two tools. Check yours before you ship fifty.

## The description is the trigger

Write each description for someone who hasn’t read your docs. Say when to use the tool in the first sentence. Some MCP clients cut long descriptions, and some search tool names before they load any description, so give the tool a plain name too.

Here is the tool in the API-shaped server.

> `patch-toggle`: PATCH /v2/toggles/{id}

And the same job in the server built from the request.

> `set_flag`: Use this when someone asks to turn a feature flag on or off. Changes one flag in one environment and posts a notice to the release channel. If several flags match the name, it changes nothing and lists them.

Each input field has its own description, so the tool’s description doesn’t repeat it.

Pick one word for each thing. If the tool says “flag”, the fields and answers say “flag” too. A “toggle” looks like a second kind of object.

Tools also carry hints. Mark `find_flags` as read only with `readOnlyHint`, and `set_flag` as a change with `destructiveHint`. Some clients use them to decide when to [ask the person first](/guides/agent-vs-chat). Others ignore them.

## Say what changed

The agent reads what your tool returns and then tells the person who asked. Return a sentence it can repeat. Here is what `set_flag` returns when it works.

> Turned off checkout-express in production (was on, now off). Notice posted to #releases.

Now suppose production has two checkout flags. Guessing in production can take down the wrong feature, so `set_flag` changes nothing and returns the choices.

> Production has 2 flags matching checkout:
> checkout-express, on, updated 2026-12-11
> checkout-saved-cards, on, updated 2026-12-03
> Nothing was changed. Ask which flag to turn off, then call set_flag again with flag_key.

Keep lists short, and say what you left out. `find_flags` starts a long list with this line.

> 44 flags in production. Showing the first 20 by key, 24 not shown. Give flag_name to narrow the list.

The agent can ask the person which flag they mean. That question isn’t an approval, since the agent can answer “are you sure?” by itself. If a change needs approval, use a step only the person can complete, such as a confirmation link in your dashboard, and refuse the change until they do.

## When something goes wrong

An error needs three things: what happened, what changed and what to do next. “404 Not Found” hides whether the flag or the environment was wrong. `set_flag` returns this instead.

> No flag matching checkout in production. Nothing was changed. Call find_flags with the environment to see the flags there.

Say “nothing was changed” only when the server knows it. `set_flag` changes the flag and then posts a notice. If the release channel doesn’t answer, the flag has already changed, and the server can’t tell whether the notice arrived. So it returns what it knows.

> Turned off checkout-express in production (was on, now off). The release channel did not answer, so the notice may not be posted. Check #releases before posting it again.

## Read-only accounts

A viewer account can check which flags are on and can’t change them.

Hide `set_flag` from viewers, and tell the agent who can make the change. Otherwise it may go looking for another way. One sentence in the viewer’s `find_flags` description is enough.

> This connection has the viewer role: it can read flags, and changing one takes an operator account.

Hiding a tool doesn’t stop a call. [A reminder asks and a check compares](/guides/checks-over-reminders), so `set_flag` checks the role every time. A viewer who calls it anyway gets this.

> Not allowed. This connection has the viewer role, which can read flags but not change them. Nothing was changed. Ask an operator to change it, or connect with an operator account.

## Before you publish

Send a real request through the MCP clients your users have, as an operator and as a viewer. Clients differ: one may look a flag up before it changes it, and another may call `set_flag` straight away.

Then check eight questions.

1. Is the tool list small, with one tool per job in users’ words?
2. Does each description’s first sentence say when to use the tool?
3. Does each thing have one name, and do the hints match what each tool does?
4. Do lists have a limit and say how many they left out?
5. When several records match, does the server change nothing and say how to choose?
6. If a job stops halfway, does the answer say what ran and what is uncertain?
7. If a change needs approval, is it a step the agent can’t complete by itself?
8. Does a viewer see who can make the change, and does a direct call still fail?

<aside class="ours">

**A tool from Words With Agents.** [is-mcp-ok](https://ismcpok.dev) checks part of the first three questions: titles, hints, names and the size of your tool list.

```sh
npx is-mcp-ok https://mcp.example.com/mcp
```

</aside>

The examples here use MCP. The same rules hold for any tool an agent calls.

<details>
<summary>Sources, checked December 2026</summary>

- MCP specification on [tools](https://modelcontextprotocol.io/specification/latest/server/tools).
- Anthropic, [Writing tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents).
- OpenAI, [planning tools for an MCP server](https://developers.openai.com/apps-sdk/plan/tools).
- [is-mcp-ok codes and rules](https://ismcpok.dev/docs/reference/mcp).
- Supabase, [a confirmation the agent could give itself](https://github.com/supabase/mcp/issues/318).

</details>
