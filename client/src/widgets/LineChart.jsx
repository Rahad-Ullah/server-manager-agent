const names = { cpu_usage: "CPU", ram_usage: "Memory", disk_space: "Disk", incoming_traffic: "Incoming traffic", outgoing_traffic: "Outgoing traffic", uptime: "Uptime" };

// Memory and disk arrive in bytes; show them in GB so the number is readable.
function formatValue(value, unit) {
  if (unit === "bytes") return `${(value / 1024 ** 3).toFixed(1)} GB`;
  return `${Number(value.toFixed(2))} ${unit}`;
}

// One small line per series, each with its own scale.
export default function LineChart({ data }) {
  const series = (data?.series ?? []).filter((s) => s.points.length > 1).slice(0, 2);
  if (series.length === 0) return <p className="muted">No data points yet.</p>;
  return (
    <div className="charts">
      {series.map((s) => (
        <Line key={s.name} series={s} />
      ))}
    </div>
  );
}

function Line({ series }) {
  const width = 600;
  const height = 96;
  const values = series.points.map((p) => p.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const path = series.points
    .map((p, i) => {
      const x = (i / (series.points.length - 1)) * width;
      const y = height - ((p.value - min) / range) * (height - 10) - 5;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  const latest = values[values.length - 1];

  return (
    <figure className="chart">
      <figcaption>
        {names[series.name] ?? series.name.replace(/_/g, " ")}
        <strong>{formatValue(latest, series.unit)}</strong>
      </figcaption>
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        <path className="area" d={`${path} L${width},${height} L0,${height} Z`} />
        <path className="line" d={path} fill="none" stroke="currentColor" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      </svg>
    </figure>
  );
}
