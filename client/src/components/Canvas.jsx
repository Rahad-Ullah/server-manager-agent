import Widget from "./Widget.jsx";

export default function Canvas({ canvas }) {
  if (canvas.widgets.length === 0) {
    return (
      <main className="canvas canvas-empty">
        <p>Nothing here yet. Ask for what you want to see.</p>
      </main>
    );
  }

  return (
    <main className="canvas">
      {canvas.widgets.map((widget, index) => (
        <Widget key={widget.id} widget={widget} index={index} />
      ))}
    </main>
  );
}
