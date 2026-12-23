import { createAgent } from "langchain";
import { model } from "./model.js";
import { readServerDataTool } from "./tools.js";
import {
  addWidgetTool,
  getCanvasTool,
  moveWidgetTool,
  removeWidgetTool,
  updateWidgetTool,
} from "./canvas.js";

export const agent = createAgent({
  model,
  tools: [
    readServerDataTool,
    addWidgetTool,
    getCanvasTool,
    updateWidgetTool,
    moveWidgetTool,
    removeWidgetTool,
  ],
  systemPrompt: `You are a server assistant. Use the tools to answer questions. 
  Answer in plain text, without markdown. Show what the user asks about on the canvas: read the data you need, then add a widget with addWidget for each important part. Before you change the canvas, call getCanvas to see what is on it, and change the widgets that are already there instead of adding ones. Reply in one short sentence.`,
});
