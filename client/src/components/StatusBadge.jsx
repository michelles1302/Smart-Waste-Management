export default function StatusBadge({ status }) {
  const className = status === "Collected" ? "status-collected"
    : status === "In Progress" ? "status-progress" : "status-reported";
  return <span className={`status-badge ${className}`}>{status}</span>;
}
