// Sends events to the browser one line at a time (newline-delimited JSON).
export function startStream(res) {
  res.setHeader("Content-Type", "application/x-ndjson; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache");
  res.flushHeaders();

  return (event) => res.write(JSON.stringify(event) + "\n");
}
