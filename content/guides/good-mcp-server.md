---
navigation.group: III
title: How to make a good MCP server
description: Define a tool for each job, enforce access on the server and report exactly what changed.
---

Design each Model Context Protocol (MCP) tool around a job a person can name. Keep the API calls needed to complete that job inside the server. Separate tools that read data from tools that change it.

## One action for one job

A feature flag controls whether a feature is on or off. In this example, operators need to find flags and change one flag at a time.

| Tool | Inputs | Result |
| --- | --- | --- |
| `find_flags` | Environment and optional name filter | Matching flag keys and current states |
| `set_flag` | Environment, flag name or unique key, desired state | Previous state, new state and status of the release notice |

The server can look up the environment ID, resolve a flag by name, check permission, update the flag and post a notice. A caller should only need to supply the inputs that determine the outcome.

Accept an explicit state such as `off`. A request to toggle the flag can reverse a successful change if the caller retries it.

When the same product also serves a CLI, an HTTP API or a UI, define the shared capabilities once and expose MCP as an adapter. [One list of operations, every interface](/guides/one-operation-list) covers that shared list and when to switch large APIs to discovery tools.

## Write descriptions for tool selection

Use the same term in the tool name, fields and results. Put the condition for using the tool first. Describe side effects and any case where the tool will decline to act. Document individual inputs in the input schema.

An example description for `set_flag` follows.

> Use this tool to turn one feature flag on or off in one environment. A change posts a notice to the release channel. If several flags match the name, the tool lists them and leaves them unchanged.

Mark `find_flags` with `readOnlyHint`. For `set_flag`, set `readOnlyHint` to false and use `destructiveHint` to indicate that it can overwrite existing state. Clients can use these hints when deciding whether to [request approval](/guides/agent-vs-chat). Enforce permissions on the server regardless of client behavior.

## Enforce access and approval

List only the tools available to the connected account. Explain the account's limits in the tools it can use. A viewer can read flags. An operator can also change them.

[Check the role](/guides/checks-over-reminders) on every call, including calls to a tool omitted from the list. Reject a viewer's attempt to change a flag before writing anything. Identify the role needed to proceed.

When a change requires human approval, bind the approval to the exact target and requested state. Require a step only the authorized person can complete, such as confirming the change in a signed-in dashboard. Selecting a matching record resolves ambiguity. It grants no permission to change it.

## Report the result of each action

Return enough information for the caller to identify the target, tell what changed and decide what to do next. Limit large lists. State the sort order, the number omitted and how to get the rest.

The following sample responses cover a production flag named `checkout-express`.

| Condition | Example response |
| --- | --- |
| Success | Turned checkout-express off in production. It was on. Posted the notice to #releases. |
| No match | No production flag matches checkout. Nothing changed. Call `find_flags` for production. |
| Two matches | Both checkout-express and checkout-saved-cards match. Nothing changed. Ask which one to use and call `set_flag` with its unique key. |
| Limited list | 44 production flags. Showing the first 20 by key. Narrow the name filter to find one of the 24 omitted flags. |
| Notice timed out after the update | Turned checkout-express off in production. Delivery of the notice is unconfirmed. Check #releases before posting again. |
| Viewer requested a write | Nothing changed. This account can read flags. Ask an operator to make the change. |

Claim that nothing changed only when the server can confirm it. If the write itself times out, report the uncertainty and check the saved state before retrying.

## Test through the client

Use a test environment and exercise each supported client with an operator and a viewer. Check which tool the client selects and verify the resulting state independently.

- Try a unique name, a missing name and an ambiguous name. Only the unique match may proceed to a write.
- Withhold a required approval. Confirm that the state stays unchanged.
- Call the write tool directly as a viewer. Confirm that the server refuses it.
- Interrupt delivery of the notice after a successful update. Verify that the result distinguishes the completed write from the uncertain delivery.

Measure the full tool list that each client sends to the model. Descriptions and schemas contribute to its size, so tool count alone gives an incomplete estimate.

<aside class="ours">

[is-mcp-ok](https://ismcpok.dev), a Words With Agents tool, checks names, titles and hints and estimates the size of the list. Replace the sample endpoint with a server you control.

```sh
npx is-mcp-ok https://mcp.example.com/mcp
```

</aside>

<details>
<summary>Sources</summary>

- MCP specification on [tools](https://modelcontextprotocol.io/specification/latest/server/tools).
- Anthropic, [Writing tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents).
- OpenAI, [planning tools for an MCP server](https://developers.openai.com/apps-sdk/plan/tools).
- [is-mcp-ok codes and rules](https://ismcpok.dev/docs/reference/mcp).
- Supabase, [a confirmation the agent could give itself](https://github.com/supabase/mcp/issues/318).

</details>
