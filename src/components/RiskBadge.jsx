export default function RiskBadge({ risk = 'Low', status }) {
  const value = status || risk;
  const lower = String(value).toLowerCase();
  const classes = lower.includes('clean') || lower.includes('low') || lower.includes('verified')
    ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
    : lower.includes('medium') || lower.includes('review') || lower.includes('pending')
      ? 'bg-amber-50 text-amber-700 ring-amber-200'
      : 'bg-rose-50 text-rose-700 ring-rose-200';
  return <span className={`badge ring-1 ${classes}`}>{value}</span>;
}
