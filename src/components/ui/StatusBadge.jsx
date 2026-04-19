const variants = {
  normal: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25',
  warning: 'bg-amber-500/15 text-amber-200 border-amber-400/25',
  critical: 'bg-rose-500/15 text-rose-200 border-rose-400/25',
  operational: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25',
  degraded: 'bg-amber-500/15 text-amber-200 border-amber-400/25',
  low: 'bg-sky-500/15 text-sky-200 border-sky-400/25',
  medium: 'bg-amber-500/15 text-amber-200 border-amber-400/25',
  high: 'bg-rose-500/15 text-rose-200 border-rose-400/25',
};

const labels = {
  normal: 'Normal',
  warning: 'Warning',
  critical: 'Critical',
  operational: 'Operational',
  degraded: 'Degraded',
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

export default function StatusBadge({ status, className = '' }) {
  const key = String(status || '').toLowerCase();
  const style = variants[key] || variants.normal;
  const text = labels[key] || status;

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide uppercase ${style} ${className}`}
    >
      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current opacity-80" />
      {text}
    </span>
  );
}
