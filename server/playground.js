import { model } from "./src/model.js";
import { serverStatusTool } from "./src/tools.js";

const modelWithTools = model.bindTools([serverStatusTool]);

const messages = [{ role: "user", content: "Is my server running?" }];

const reply = await modelWithTools.invoke(messages);
messages.push(reply);

const toolCall = reply.tool_calls[0];
const result = await serverStatusTool.invoke(toolCall.args);
messages.push({
  role: "tool",
  content: JSON.stringify(result),
  tool_call_id: toolCall.id,
});

const answer = await modelWithTools.invoke(messages);
console.log(answer.text);