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

// ------------ invoke vs stream --------------

// const question = "What is a VPS? Explain it in one paragraph.";

// console.log("invoke:");
// const reply = await model.invoke(question);
// console.log(reply.text);

// console.log("stream:");
// const stream = await model.stream(question);
// for await (const chunk of stream) {
//   process.stdout.write(chunk.text);
// }
