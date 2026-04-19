export default function MetricCard({
  icon: Icon,
  label,
  value,
  sub,
  accentClass = 'text-cyan-300',
  className = '',
}) {
  return (
    <div
      className={`glass glass-hover rounded-2xl p-4 flex flex-col gap-2 ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
          {label}
        </span>
        {Icon && (
          <span
            className={`inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 border border-white/10 ${accentClass}`}
          >
            <Icon className="h-4 w-4" strokeWidth={1.75} />
          </span>
        )}
      </div>
      <div className={`text-2xl font-display font-semibold tracking-tight ${accentClass}`}>
        {value}
      </div>
      {sub && <p className="text-xs text-slate-500">{sub}</p>}
    </div>
  );
}
