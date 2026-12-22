export const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—";

export const daysLeft = (value) => Math.ceil((new Date(value) - Date.now()) / 86_400_000);

export const label = (key) => key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

export const show = (value) => {
  if (value === true) return "Yes";
  if (value === false) return "No";
  if (value == null) return "—";
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}T/.test(value)) return formatDate(value);
  return String(value);
};

export const isGood = (status) => ["running", "active", "enabled", "completed", "success"].includes(String(status).toLowerCase());
