export default function SummaryCard({
  title,
  value,
  hint,
  icon: Icon,
  trend,
  className = '',
}) {
  return (
    <div
      className={`glass glass-hover rounded-2xl p-5 relative overflow-hidden group ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-400 font-medium">{title}</p>
          <p className="mt-2 text-3xl font-display font-bold tracking-tight text-white">{value}</p>
          {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
          {trend && (
            <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-emerald-400/90">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {trend}
            </p>
          )}
        </div>
        {Icon && (
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300 border border-cyan-400/20">
            <Icon className="h-5 w-5" strokeWidth={1.75} />
          </span>
        )}
      </div>
    </div>
  );
}
