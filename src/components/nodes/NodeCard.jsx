import { ArrowRight, BatteryMedium, Radio, Wifi } from 'lucide-react';
import { Sparkline } from '../charts/TrendChart.jsx';
import { formatRelative } from '../../lib/format.js';

export default function NodeCard({ node, onViewDetails }) {
  const signalColor =
    node.signal >= 90 ? 'text-emerald-400' : node.signal >= 75 ? 'text-amber-300' : 'text-rose-300';

  return (
    <article className="glass glass-hover rounded-3xl p-6 flex flex-col gap-5 relative overflow-hidden group">
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-sky-500/5 via-transparent to-violet-500/10 pointer-events-none" />

      <header className="relative flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-display text-xl font-semibold text-white">{node.name}</h3>
            <span
              className={`flex h-2.5 w-2.5 rounded-full ${node.live ? 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]' : 'bg-slate-500'}`}
              title={node.live ? 'Live' : 'Offline'}
            />
          </div>
          <p className="mt-1 text-sm text-slate-400 line-clamp-2">{node.connectedDomainTitle}</p>
        </div>
        <div className="flex flex-col items-end gap-1 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1 text-slate-300">
            <Radio className="h-3.5 w-3.5 text-cyan-400" />
            {node.live ? 'Streaming' : 'Idle'}
          </span>
          <span>{formatRelative(node.lastHeartbeat)}</span>
        </div>
      </header>

      <div className="relative grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
        <StatPill label="PM2.5" value={`${node.pm25}`} />
        <StatPill label="PM10" value={`${node.pm10}`} />
        <StatPill label="CO" value={`${node.co} ppm`} />
        <StatPill label="Temp" value={`${node.temperature}°C`} />
        <StatPill label="RH" value={`${node.humidity}%`} />
      </div>

      <div className="relative flex flex-wrap items-center gap-4 text-xs">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1.5">
          <BatteryMedium className="h-4 w-4 text-cyan-300" />
          <span className="text-slate-300 font-medium">{node.battery}%</span>
          <span className="text-slate-500">battery</span>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1.5">
          <Wifi className={`h-4 w-4 ${signalColor}`} />
          <span className={`font-medium ${signalColor}`}>{node.signal}%</span>
          <span className="text-slate-500">signal</span>
        </div>
      </div>

      <div className="relative rounded-2xl border border-white/10 bg-black/25 p-2">
        <Sparkline data={node.sparkline} color="#38bdf8" height={44} />
      </div>

      <button
        type="button"
        onClick={() => onViewDetails?.(node)}
        className="relative inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500/20 to-violet-500/20 border border-cyan-400/25 px-4 py-2.5 text-sm font-medium text-cyan-100 hover:from-cyan-500/30 hover:to-violet-500/30 transition-all"
      >
        View Details
        <ArrowRight className="h-4 w-4" />
      </button>
    </article>
  );
}

function StatPill({ label, value }) {
  return (
    <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] px-3 py-2">
      <p className="text-[10px] uppercase tracking-wider text-slate-500">{label}</p>
      <p className="text-slate-100 font-semibold">{value}</p>
    </div>
  );
}
