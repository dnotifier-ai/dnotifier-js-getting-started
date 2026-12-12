# DNotifier JavaScript getting started

Connect to [DNotifier](https://www.dnotifier.com) from Node.js and run your first AI agent in about five minutes.

DNotifier is an AI agent platform: one SDK and managed services to build, orchestrate, trace and test multi-agent workflows that run in your own app.

[Website](https://www.dnotifier.com) · [Features](https://www.dnotifier.com/features/) · [Pricing](https://www.dnotifier.com/pricing/) · [Docs](https://dnotifier.gitbook.io/product-docs) · [Blog](https://www.dnotifier.com/blog/) · [YouTube](https://www.youtube.com/@dnotifier) · [npm package](https://www.npmjs.com/package/@dnotifier-realtime/dnotifier)

## What you'll build

One script, `src/index.js`, that connects to DNotifier with your project's keys and runs a `calculator` agent with one tool, `math.add`. The model decides when to call the tool, your code runs it, and the agent gives the final answer. The whole run shows up in the portal under **Observe > Traces**.

The agent code runs here, in your app. DNotifier handles the model calls, tool routing and tracing.

## Prerequisites

- Node.js 20.12 or later (`node -v`)
- A DNotifier account and a project. Sign up at [app.dnotifier.com](https://app.dnotifier.com), go to **Projects**, create one and copy its **App ID** and **Secret**.
- AI features (agents, workflows, model calls) need a paid plan. The Free plan covers realtime messaging and chat. See [pricing](https://www.dnotifier.com/pricing/).

## Run it

Clone the repo and add your keys:

```bash
git clone https://github.com/dnotifier-ai/dnotifier-js-getting-started.git
cd dnotifier-js-getting-started
cp .env.example .env    # then add your App ID and Secret
```

Then two commands:

```bash
npm install
npm start
```

```text
Connected to DNotifier.
You: What is 21 + 21?
Agent: 21 + 21 is 42.
See this run at https://app.dnotifier.com under Observe > Traces.
```

Ask it something else:

```bash
npm start -- "What is 1250 + 4375?"
```

The model writes the answer, so the wording can differ from run to run.

## How it works

| Code | What it does |
|------|--------------|
| `new DNotifier({ appId, secret, userId, transport: "http" })` | Creates the client. Use `http` for agents and workflows. |
| `notifier.connect()` | Signs in with your project's keys. |
| `notifier.tools.register({...})` | Gives the agent a function from your code. `inputSchema` tells the model which arguments to send. |
| `DNotifier.defineAgent({...})` | An agent is instructions, a model and tools. `permissions` lists the tools it may run. |
| `notifier.runAgent(agent, { input })` | Runs the agent until it has a final answer, calling tools as needed. |
| `observability: true` | Records the run, the model call and the tool call in **Observe > Traces**. |

Read more in the docs:

- [Quickstart: your first agent](https://dnotifier.gitbook.io/product-docs/getting-started/quickstart)
- [Credentials and environment](https://dnotifier.gitbook.io/product-docs/getting-started/getting-set-up/credentials)
- [Create an agent](https://dnotifier.gitbook.io/product-docs/build-agents/create-agent)
- [Give your agent tools](https://dnotifier.gitbook.io/product-docs/build-agents/tools)

## Keep your secret safe

The secret lives in `.env`, which is in `.gitignore`. Run this code on your machine or server only. Never put the secret in browser or mobile code.

## Troubleshooting

| You see | Do this |
|---------|---------|
| `Missing keys` | Copy `.env.example` to `.env` and fill in both values. |
| `Could not connect` | Check the App ID and Secret in the portal under **Projects**. |
| `AI features are not enabled on this project` | Agents need a paid plan. See [pricing](https://www.dnotifier.com/pricing/). |
| `process.loadEnvFile is not a function` | Update to Node.js 20.12 or later. |

## Next steps

- [Multi-agent workflows](https://dnotifier.gitbook.io/product-docs/build-agents/workflows): several agents working together
- [Connect MCP servers](https://dnotifier.gitbook.io/product-docs/build-agents/mcp): tools from any MCP server
- [Observe, evaluate and test in the portal](https://dnotifier.gitbook.io/product-docs/observe-and-test/portal): traces, cost, experiments
- [More examples](https://github.com/dnotifier-ai/dnotifier-ai-infrastructure-platform): 33 use cases in TypeScript, Python and Dart
- [Python version of this repo](https://github.com/dnotifier-ai/dnotifier-python-getting-started)
- [Compare DNotifier with LangChain](https://www.dnotifier.com/alternatives/langchain/), [LangGraph](https://www.dnotifier.com/alternatives/langgraph/) and [CrewAI](https://www.dnotifier.com/alternatives/crewai/)
- [Video tutorials on YouTube](https://www.youtube.com/@dnotifier)

## License

The code in this repo is MIT licensed (see [LICENSE](./LICENSE)). The DNotifier SDK has its own license; see the [npm package page](https://www.npmjs.com/package/@dnotifier-realtime/dnotifier).
