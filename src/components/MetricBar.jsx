export default function MetricBar({ icon: Icon, label, value, suffix = '/100' }) {
  const width = Math.max(4, Math.min(100, Number(value || 0)));
  return (
    <div className="grid gap-2">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {Icon && <Icon className="text-pinkx" size={20} />}
          <span className="text-sm font-bold text-ink">{label}</span>
        </div>
        <span className="text-sm font-black text-pinkx">{value}<span className="font-semibold text-muted">{suffix}</span></span>
      </div>
      <div className="h-2 rounded-full bg-slate-100">
        <div className="h-2 rounded-full bg-pink-gradient" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}
