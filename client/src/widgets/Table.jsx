import { label, show } from "./format.js";

export default function Table({ data }) {
  const rows = Array.isArray(data) ? data : [];
  if (rows.length === 0) return <p className="muted">No rows.</p>;
  const columns = Object.keys(rows[0]);
  return (
    <table className="table">
      <thead>
        <tr>{columns.map((c) => <th key={c}>{label(c)}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>{columns.map((c) => <td key={c}>{show(row[c])}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );
}
