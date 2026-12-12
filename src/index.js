// Connect to DNotifier and run your first AI agent.
// The agent has one tool, math.add, and the model decides when to call it.
// Usage: npm start
//        npm start -- "What is 1250 + 4375?"
import { DNotifier } from "@dnotifier-realtime/dnotifier";
import { createClient } from "./config.js";

const question = process.argv.slice(2).join(" ") || "What is 21 + 21?";
const notifier = createClient();

try {
  // 1. Connect with your project's keys.
  try {
    await notifier.connect();
  } catch (error) {
    console.error("Could not connect:", error.message);
    console.error("Check DNOTIFIER_APP_ID and DNOTIFIER_SECRET in your .env file, and your internet connection.");
    process.exit(1);
  }
  console.log("Connected to DNotifier.");

  if (!notifier.aiEnabled) {
    console.error("AI features are not enabled on this project. Agents need a paid plan: https://www.dnotifier.com/pricing/");
    process.exit(1);
  }

  // 2. A tool is a function in your own code that the agent may call.
  const add = notifier.tools.register({
    name: "math.add",
    description: "Add two numbers",
    inputSchema: {
      type: "object",
      properties: { a: { type: "number" }, b: { type: "number" } },
      required: ["a", "b"],
    },
    execute: async ({ a, b }) => ({ sum: a + b }),
  });

  // 3. An agent is instructions, a model and the tools it may use.
  const agent = DNotifier.defineAgent({
    name: "calculator",
    instructions: "You are a calculator. Use math.add to add numbers.",
    provider: "open_ai",
    model: "gpt-4o-mini",
    tools: [add],
    permissions: { "math.add": ["execute"] },
    observability: true, // shows the run in the portal under Observe > Traces
  });

  // 4. Run it.
  console.log(`You: ${question}`);
  const result = await notifier.runAgent(agent, { input: question });
  console.log(`Agent: ${result.output}`);
  console.log("See this run at https://app.dnotifier.com under Observe > Traces.");
} catch (error) {
  console.error("The agent run failed:", error.message);
  process.exitCode = 1;
} finally {
  notifier.disconnect();
}
