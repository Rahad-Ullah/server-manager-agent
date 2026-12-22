import { useState } from "react";
import { streamChat } from "../lib/api.js";

const suggestions = [
  "What needs my attention?",
  "Show my CPU usage as a chart",
  "Is my server running?",
];

export default function ChatBox({ onCanvas }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function send(text) {
    if (!text.trim() || busy) return;
    const history = [...messages, { role: "user", content: text }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);

    // Text that comes after a tool call is a new reply: it replaces the earlier one.
    let newReply = false;
    await streamChat(history, (event) => {
      if (event.type === "text") {
        const replace = newReply;
        newReply = false;
        setMessages((all) => {
          const last = all[all.length - 1];
          const content = replace ? event.text : last.content + event.text;
          return [...all.slice(0, -1), { ...last, content }];
        });
      }
      if (event.type === "tool") {
        setStatus(event.label);
        newReply = true;
      }
      if (event.type === "canvas") onCanvas(event.canvas);
    });

    setStatus("");
    setBusy(false);
  }

  const last = messages[messages.length - 1];

  return (
    <footer className="chat">
      <div className="chat-inner">
      {last?.role === "assistant" && (last.content || status) && (
        <div className="answer">
          {status && <p className="status">{status}</p>}
          {last.content && <p>{last.content}</p>}
        </div>
      )}
      <div className="suggestions">
        {suggestions.map((text) => (
          <button key={text} onClick={() => send(text)} disabled={busy}>
            {text}
          </button>
        ))}
      </div>
      <form
        className="chat-input"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything about your server…"
        />
        <button type="submit" disabled={busy}>Send</button>
      </form>
      </div>
    </footer>
  );
}
