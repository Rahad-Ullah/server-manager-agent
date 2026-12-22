// Turns raw Hostinger data into simple rows that the widgets can show.
const list = (raw) => (Array.isArray(raw) ? raw : raw?.data ?? []);
const money = (cents, currency) =>
  cents == null ? null : `${(cents / 100).toFixed(2)} ${currency ?? ""}`.trim();

const views = {
  subscriptions: (raw) =>
    list(raw).map((s) => ({
      name: s.name,
      status: s.status,
      expiresAt: s.expires_at,
      autoRenew: s.is_auto_renewed,
      renewalPrice: money(s.renewal_price, s.currency_code),
    })),

  servers: (raw) =>
    list(raw).map((v) => ({
      name: v.hostname,
      status: v.state,
      plan: v.plan,
      cpus: v.cpus,
      memoryGb: v.memory ? Math.round(v.memory / 1024) : null,
    })),

  serverMetrics: (raw) => ({
    series: Object.entries(raw ?? {}).map(([name, metric]) => ({
      name,
      unit: metric.unit,
      points: Object.entries(metric.usage ?? {}).map(([time, value]) => ({
        time: Number(time) * 1000,
        value,
      })),
    })),
  }),

  backups: (raw) =>
    list(raw).map((b) => ({ name: `Backup ${b.id}`, location: b.location, createdAt: b.created_at })),

  serverActions: (raw) =>
    list(raw).map((a) => ({ name: a.name, status: a.state, createdAt: a.created_at })),

  domains: (raw) =>
    list(raw).map((d) => ({ name: d.domain, status: d.status, expiresAt: d.expires_at })),

  websites: (raw) =>
    list(raw).map((w) => ({
      name: w.domain,
      type: w.website_type,
      status: w.is_enabled ? "enabled" : "disabled",
      createdAt: w.created_at,
    })),
};

export function toView(source, raw) {
  const view = views[source];
  return view ? view(raw) : raw;
}
