import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { getCanvas } from "./lib/api.js";
import Canvas from "./components/Canvas.jsx";
import ChatBox from "./components/ChatBox.jsx";

export default function App() {
  const [canvas, setCanvas] = useState({ widgets: [] });
  const shown = useRef(JSON.stringify(canvas));

  useEffect(() => {
    getCanvas().then((saved) => {
      shown.current = JSON.stringify(saved);
      setCanvas(saved);
    });
  }, []);

  // Widgets that move, appear, or leave glide into place instead of jumping.
  // The server sends the canvas after every tool call, often unchanged: those are skipped,
  // so the page only animates when the widgets really change.
  function updateCanvas(next) {
    const json = JSON.stringify(next);
    if (json === shown.current) return;
    shown.current = json;
    if (!document.startViewTransition) return setCanvas(next);
    document.startViewTransition(() => flushSync(() => setCanvas(next)));
  }

  return (
    <div className="app">
      <header className="app-header">
        <span className="logo" />
        <h1>My Server Manager</h1>
      </header>
      <Canvas canvas={canvas} />
      <ChatBox onCanvas={updateCanvas} />
    </div>
  );
}
