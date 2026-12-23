import { createAgent } from "langchain";
import { model } from "./model.js";
import { readServerDataTool } from "./tools.js";

export const agent = createAgent({
  model,
  tools: [readServerDataTool],
  systemPrompt: `You are a server assistant. Use the tools to answer questions, and keep your answers short. 
  Answer in plain text, without markdown.`,
});
