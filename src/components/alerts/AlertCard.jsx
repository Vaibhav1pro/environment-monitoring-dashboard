import { AlertTriangle, Clock } from 'lucide-react';
import StatusBadge from '../ui/StatusBadge.jsx';
import { formatTime } from '../../lib/format.js';

export default function AlertCard({ alert }) {
  return (
    <article className="glass glass-hover rounded-2xl p-5 flex flex-col gap-3 border-l-4 border-l-cyan-400/40">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-start gap-3 min-w-0">
          <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 text-rose-300 border border-rose-400/20">
            <AlertTriangle className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <h4 className="font-display font-semibold text-white leading-snug">{alert.title}</h4>
            <p className="mt-1 text-sm text-slate-400 leading-relaxed">{alert.description}</p>
          </div>
        </div>
        <StatusBadge status={alert.severity} />
      </div>

      <div className="flex flex-wrap items-center gap-3 text-xs">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-2 py-1 border border-white/10 text-slate-300">
          <span className="text-slate-500">Metric</span>
          <span className="font-medium text-cyan-200">{alert.metric}</span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-2 py-1 border border-white/10 text-slate-300">
          <span className="text-slate-500">Reading</span>
          <span className="font-mono text-violet-200">{alert.value}</span>
        </span>
        <span className="inline-flex items-center gap-1 text-slate-500">
          <Clock className="h-3.5 w-3.5" />
          {formatTime(alert.timestamp)}
        </span>
      </div>
    </article>
  );
}
