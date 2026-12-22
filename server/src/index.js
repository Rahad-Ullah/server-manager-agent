import express from "express";
import { startStream } from "./stream.js";
import { agent } from "./agent.js";

const app = express();
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.get("/api/canvas", (req, res) => {
  res.json({ widgets: [] });
});

const toolLabels = {
  hostinger_search: "Searching Hostinger's API...",
  hostinger_execute: "Fetching data from Hostinger...",
  "hostinger_multi-execute": "Fetching data from Hostinger...",
};

app.post("/api/chat", async (req, res) => {
  const send = startStream(res);
  const stream = await agent.stream(
    { messages: req.body.messages },
    { streamMode: "messages" },
  );

  for await (const [chunk] of stream) {
    const toolName =
      chunk.name ??
      chunk.tool_calls?.[0]?.name ??
      chunk.tool_call_chunks?.[0]?.name ??
      chunk.contentBlocks?.find((block) => block.type === "tool_call")?.name;

    if (toolName) {
      send({
        type: "tool",
        label: toolLabels[toolName] ?? `Running ${toolName}...`,
      });
    }

    if (chunk.type === "ai" && chunk.text) {
      send({ type: "text", text: chunk.text });
    }
  }
  res.end();
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
