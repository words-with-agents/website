---
navigation.group: III
title: One list of operations, every interface
description: Define each operation once, serve every caller through a thin adapter and record every operation an interface leaves out.
---

Define each operation once with a name, an input schema and a handler. Expose that list through a thin adapter for each kind of caller the tool serves: a CLI, an MCP server, an HTTP API and a UI. Keep the capabilities equal across interfaces while letting each interface keep its own shape, and record every operation an interface leaves out.

## Match each interface to its caller

Add an interface for each kind of caller that reaches the tool.

| Caller | CLI | Local MCP | Remote MCP | HTTP API | UI |
| --- | --- | --- | --- | --- | --- |
| Coding agent with a shell | Yes | Yes | Yes | Through scripts | Through a browser tool |
| Hosted chat or mobile assistant | No | No | Yes | No | Links or MCP Apps |
| CI and backend services | Yes | Rarely | Rarely | Yes | No |
| Person | Yes | No | No | Through scripts | Yes |

For a small local tool with no server, ship a library and a CLI first. Add an MCP server once a caller without a shell appears; the CLI can serve it directly through a subcommand such as `mytool mcp`. An application with a UI ships all four interfaces. Build the UI as a client of the same operation list so no capability lives only behind a button.

## Keep capabilities equal and let the shape differ

Keep the canonical list in code or a schema, the way Kubernetes serves one API specification that `kubectl` fetches from the API server. Keep operation names and flag names consistent across interfaces, and support `--json` on every CLI command so scripts and agents read structured output.

In the CLI and HTTP API, expose one command or route per operation. In MCP, avoid mirroring every operation as its own tool. For a small set of workflows, [define one MCP tool per job](/guides/good-mcp-server) and fold multi-step calls into the server, as Anthropic recommends. Once the operation list grows large, switch to discovery and execution tools: Cloudflare exposes its API over MCP with two tools (`search` and `execute`) in about 1,000 tokens compared with 1.17 million for one tool per endpoint, and Stripe exposes four API tools (`stripe_api_search`, `stripe_api_details`, `stripe_api_read` and `stripe_api_write`).

## Put exceptions in the operation list

Mark operations that handle secrets, move money, delete data or require [human approval](/guides/agent-vs-chat) with flags on the operation definition itself, so every adapter enforces the same boundary.

- **CLI.** Require `--force` in scripts or confirmation in a terminal before running a destructive operation.
- **MCP and UI.** Send sensitive input and approvals to a signed-in page outside the model. Stripe can require review and approval in the Dashboard for actions such as creating a refund or moving money. The confirmation depends on the action, not on the `stripe_api_write` tool that carries it. The MCP elicitation specification requires URL mode for secrets, credentials and payment credentials because those values must not pass through the MCP client.
- **Read-only modes.** Filter on the operation's write flag in one place. GitHub's MCP server skips write tools when `--read-only` is set, even if a caller names them in `--tools`.

## Check parity with a test

Add a [check](/guides/checks-over-reminders) that reads what each interface serves and compares it with the operation list in both directions. It fails when an operation is neither reachable nor excluded with a reason on one of the tool's interfaces. It also fails when an interface offers a route, command, tool or button that maps to no operation. Read the served interfaces, such as the MCP server's `tools/list` response, because a capability added outside the list never appears in the definitions. This parity test is this guide's recommendation; Cloudflare takes a different route and generates its `cf` CLI from one API schema in CI, with documentation and SDKs planned from the same pipeline.

The following sketch uses invented helpers (`op`, `serveHttp`, `serveCli`, `serveMcp`, `mountUi`, `checkInterfaces`) to show the structure; they are not a real library. Before, a link checker exposes its actions only as HTTP routes, so a shell user writes `curl` and a chat client has no access.

```ts
app.post('/links/check', async c => c.json(await checkLinks(await c.req.json())))
app.post('/links/fetch', async c => c.json(await fetchLink(await c.req.json())))
app.delete('/cache', async c => c.json(await clearCache()))
```

After, one operation list drives every adapter. The HTTP API and the CLI get one route and one command per operation. Each operation names its own MCP tool, points to the tool that covers it, or records why MCP leaves it out, so `serveMcp` never turns the list into one tool per operation.

```ts
export const operations = {
  'links.check': op({
    input: z.object({ path: z.string(), external: z.boolean().default(false) }),
    run: checkLinks,
    mcp: { tool: 'check_links' },
  }),
  'links.fetch': op({
    input: z.object({ url: z.string() }),
    run: fetchLink,
    mcp: { via: 'links.check' }, // check_links fetches links as part of the check
    ui: { via: 'links.check' },  // Run check covers the same step
  }),
  'cache.clear': op({
    input: z.object({}),
    destructive: true,
    run: clearCache,
    mcp: { exclude: 'Clearing stops every running check. Run `mytool cache clear` in a terminal.' },
  }),
}

const http = serveHttp(operations) // POST /links/check, POST /links/fetch, DELETE /cache
const cli = serveCli(operations)   // mytool links check <path> --external --json; cache clear requires --force
const mcp = serveMcp(operations)   // mytool mcp: check_links
const ui = mountUi(operations)     // results view and a "Clear cache" button with a confirmation dialog

test('every operation is reachable or excluded, and every interface maps to the list', async () => {
  const report = await checkInterfaces(operations, {
    http: http.routes(),
    cli: cli.commands(),
    mcp: await mcp.listTools(), // the served tools/list
    ui: ui.actions(),           // { 'Clear cache': 'cache.clear', 'Run check': 'links.check' }
  })
  expect(report.problems).toEqual([])
})
```

For each `via` entry, follow the reference to an action the interface actually serves. Remove the `ui` entry from `links.fetch`. The test must report that the UI leaves out `links.fetch` without a reason. Restore the entry, then add a route that calls `exportLinks` directly. The test must fail until that route maps to an operation.

## Read CLI and MCP benchmarks with their scope

Published comparisons of CLI and MCP for agents disagree, so choose interfaces for your callers rather than on a general claim that one beats the other.

- **Zechner (August 2025).** Across three terminal-control tasks (ten runs each in Claude Code), `terminalcp` MCP and `terminalcp` CLI both reached 100% success; MCP was 23% faster and 2.5% cheaper.
- **Arize (May 2026).** Across 25 GitHub tasks (500 trials with Claude Opus 4.6), the official GitHub MCP server and `gh` CLI landed in a narrow correctness band (0.826 to 0.845). On the hardest analysis tier, MCP cost over six times as much and took five times longer than CLI skills, while MCP beat the skills on a write task matching `create_branch` and `create_pull_request`.
- **Scale Labs (July 2026).** Across 50 long-horizon enterprise tasks where CLI commands were generated 1-to-1 from the same MCP schemas, frontier models (Opus 4.8 and GPT-5.5) converged on task success across both interfaces. CLI runs took more turns and 20% to 40% longer wall-clock time, while cost per solved task flipped by harness: Opus 4.8 on Claude Code was cheaper on MCP, and GPT-5.5 on the OpenAI Agents SDK was cheaper on CLI.

Measure token cost and latency on your own tasks and harness before tuning an interface.

<aside class="ours">

[is-mcp-ok](https://ismcpok.dev), a Words With Agents tool, measures the size of an MCP server's tool list and checks its names, titles and hints. Replace the sample endpoint with a server you control.

```sh
npx is-mcp-ok https://mcp.example.com/mcp
```

</aside>

<details>
<summary>Sources</summary>

- Kubernetes, [The Kubernetes API](https://kubernetes.io/docs/concepts/overview/kubernetes-api/).
- Cloudflare, [Introducing Forge](https://blog.cloudflare.com/forge-open-source-generation-pipeline/) and [Code Mode MCP](https://blog.cloudflare.com/code-mode-mcp/).
- Stripe, [Model Context Protocol (MCP)](https://docs.stripe.com/mcp).
- GitHub, [github-mcp-server README](https://github.com/github/github-mcp-server).
- Anthropic, [Writing effective tools for AI agents](https://www.anthropic.com/engineering/writing-tools-for-agents).
- MCP specification on [elicitation](https://modelcontextprotocol.io/specification/2025-11-25/client/elicitation).
- [Command Line Interface Guidelines](https://clig.dev/).
- Mario Zechner, [MCP vs CLI: Benchmarking Tools for Coding Agents](https://mariozechner.at/posts/2025-08-15-mcp-vs-cli/).
- Arize, [MCP vs. CLI Skills for agents](https://arize.com/blog/mcp-vs-cli-skills-for-agents-what-our-eval-found-and-which-you-should-use/).
- Scale Labs, [MCP vs. CLI: Does an AI Agent's Tool Interface Still Matter?](https://labs.scale.com/blog/mcp-vs-cli).

</details>
