export default function Metric({ data }) {
  const count = Array.isArray(data) ? data.length : data?.series?.length ?? 0;
  return <p className="metric">{count}</p>;
}
