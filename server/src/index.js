import express from "express";
import { startStream } from "./stream.js";

const app = express();
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.get("/api/canvas", (req, res) => {
  res.json({ widgets: [] });
});

app.post("/api/chat", async (req, res) => {
  const send = startStream(res);

  send({ type: "text", text: "The agent is not connected yet." });
  res.end();
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
