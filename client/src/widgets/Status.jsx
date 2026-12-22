import { isGood } from "./format.js";

export default function Status({ data }) {
  const rows = Array.isArray(data) ? data : [];
  return (
    <ul className="status-list">
      {rows.map((row, i) => (
        <li key={i}>
          <span className={`dot ${isGood(row.status) ? "good" : "bad"}`} />
          <span className="name">{row.name}</span>
          <span className="muted">{row.status}</span>
        </li>
      ))}
    </ul>
  );
}
