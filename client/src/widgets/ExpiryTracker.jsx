import { daysLeft, formatDate } from "./format.js";

export default function ExpiryTracker({ data }) {
  const rows = (Array.isArray(data) ? data : [])
    .filter((row) => row.expiresAt)
    .sort((a, b) => new Date(a.expiresAt) - new Date(b.expiresAt));
  if (rows.length === 0) return <p className="muted">Nothing expires.</p>;
  return (
    <ul className="expiry-list">
      {rows.map((row, i) => {
        const days = daysLeft(row.expiresAt);
        return (
          <li key={i} className={days <= 30 ? "soon" : ""}>
            <span className="name">{row.name}</span>
            <span className="muted">{formatDate(row.expiresAt)}</span>
            <span className="days">{days} days</span>
            {row.autoRenew === false && <span className="tag">Auto-renew off</span>}
          </li>
        );
      })}
    </ul>
  );
}
