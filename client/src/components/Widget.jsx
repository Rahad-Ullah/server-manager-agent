import { useEffect, useState } from "react";
import { getData } from "../lib/api.js";
import { widgets } from "../widgets/index.js";

// Picks the component for the widget's type and loads its data from the server.
export default function Widget({ widget, index }) {
  const [result, setResult] = useState({ source: null });

  useEffect(() => {
    let active = true;
    getData(widget.source)
      .then((data) => active && setResult({ source: widget.source, data }))
      .catch((e) => active && setResult({ source: widget.source, error: e.message }));
    return () => {
      active = false;
    };
  }, [widget.source]);

  const loaded = result.source === widget.source;
  const data = loaded ? result.data : null;
  const error = loaded ? result.error : null;
  const Component = widgets[widget.type];
  const rows = Array.isArray(data) ? applyFilter(data, widget.filter) : data;

  return (
    <section
      className={`widget size-${widget.size ?? "medium"}`}
      style={{ "--i": index, viewTransitionName: `widget-${widget.id}` }}
    >
      <h2>{widget.title}</h2>
      {error && <p className="muted">{error}</p>}
      {!error && !data && <div className="skeleton" />}
      {!error && data && Component && <Component data={rows} />}
      {!Component && <p className="muted">Unknown widget: {widget.type}</p>}
    </section>
  );
}

function applyFilter(rows, filter) {
  if (!filter) return rows;
  return rows.filter((row) => row[filter.field] === filter.equals);
}
