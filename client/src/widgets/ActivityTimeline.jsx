import { formatDate } from "./format.js";

export default function ActivityTimeline({ data }) {
  const rows = (Array.isArray(data) ? data : [])
    .filter((row) => row.createdAt)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 8);
  if (rows.length === 0) return <p className="muted">No activity.</p>;
  return (
    <ol className="timeline">
      {rows.map((row, i) => (
        <li key={i}>
          <span className="name">{row.name}</span>
          <span className="muted">
            {row.status ? `${row.status} · ` : ""}
            {formatDate(row.createdAt)}
          </span>
        </li>
      ))}
    </ol>
  );
}
