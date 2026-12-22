import { createAgent } from "langchain";
import { model } from "./src/model.js";
import { serverStatusTool } from "./src/tools.js";

const agent = createAgent({
  model,
  tools: [serverStatusTool],
  systemPrompt: `You are a server assistant. Use the tools to answer questions, and keep your answers short.`,
});

const result = await agent.invoke({
  messages: [{ role: "human", content: "Is my server running?" }],
});

for (const message of result.messages) {
  console.log(message.type, message.text);
}
