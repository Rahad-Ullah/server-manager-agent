import { createAgent } from "langchain";
import { model } from "./model.js";
import { mcpClient } from "./mcp.js";

const mcpTools = await mcpClient.getTools();

export const agent = createAgent({
  model,
  tools: mcpTools,
  systemPrompt: `You are a server assistant. Use the tools to answer questions, and keep your answers short. 
  Answer in plain text, without markdown.`,
});
