import { createAgent } from "langchain";
import { model } from "./model.js";
import { readServerDataTool } from "./tools.js";
import { addWidgetTool } from "./canvas.js";

export const agent = createAgent({
  model,
  tools: [readServerDataTool, addWidgetTool],
  systemPrompt: `You are a server assistant. Use the tools to answer questions. 
  Answer in plain text, without markdown. Show what the user asks about on the canvas: read the data you need, then add a widget with addWidget for each important part. Reply in one short sentence.`,
});
