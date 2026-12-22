// Talks to our server. The chat answer arrives as a stream of JSON lines.
export async function streamChat(messages, onEvent) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop();
    for (const line of lines) {
      if (line.trim()) onEvent(JSON.parse(line));
    }
  }
}

export async function getCanvas() {
  const response = await fetch("/api/canvas");
  return response.ok ? response.json() : { widgets: [] };
}

export async function getData(source) {
  const response = await fetch(`/api/data/${source}`);
  if (!response.ok) throw new Error(`Could not load ${source}`);
  return response.json();
}
