import { Activity, Droplets, Flame, Wind } from 'lucide-react';
import StatusBadge from '../ui/StatusBadge.jsx';
import { Sparkline } from '../charts/TrendChart.jsx';
import { getDomainAccent } from '../../lib/domainAccent.js';
import { formatRelative } from '../../lib/format.js';

export default function DomainCard({ domain }) {
  const a = getDomainAccent(domain.accent);

  return (
    <article
      className={`glass glass-hover rounded-3xl p-6 relative overflow-hidden ring-1 ${a.ring} ${a.border} ${a.glow}`}
    >
      <div
        className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${a.soft} blur-2xl`}
      />
      <div className="relative flex flex-col gap-5">
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-500 font-semibold">
              {domain.shortTitle}
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold text-white leading-snug max-w-[16rem]">
              {domain.title}
            </h3>
          </div>
          <StatusBadge status={domain.status} />
        </header>

        <div className="grid grid-cols-2 gap-3">
          <MetricRow
            icon={Wind}
            label="PM2.5 / PM10"
            value={`${domain.pm25} / ${domain.pm10}`}
            unit="µg/m³"
          />
          <MetricRow
            icon={Flame}
            label="Carbon Monoxide"
            value={domain.co}
            unit={domain.coUnit}
          />
          <MetricRow
            icon={Activity}
            label="Temperature"
            value={domain.temperature}
            unit={domain.tempUnit}
          />
          <MetricRow
            icon={Droplets}
            label="Humidity"
            value={domain.humidity}
            unit={domain.humidityUnit}
          />
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span>24h trend</span>
            <span className="text-cyan-300/80 font-medium tracking-wide">● live</span>
          </div>
          <Sparkline data={domain.sparkline} color={a.chart} height={56} />
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 border-t border-white/5 pt-4">
          <span>
            Updated{' '}
            <span className="text-slate-300">{formatRelative(domain.lastUpdated)}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 border border-white/10 text-slate-300">
            <span className={`h-1.5 w-1.5 rounded-full ${a.dot}`} />
            {domain.connectedNodeName}
          </span>
        </footer>
      </div>
    </article>
  );
}

function MetricRow({ icon: Icon, label, value, unit }) {
  return (
    <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-3 hover:bg-white/[0.05] transition-colors">
      <div className="flex items-center gap-2 text-slate-500 text-[11px] font-medium uppercase tracking-wide">
        <Icon className="h-3.5 w-3.5 text-cyan-400/80" strokeWidth={1.75} />
        {label}
      </div>
      <p className="mt-2 text-lg font-semibold text-white tracking-tight">
        {value}
        <span className="ml-1 text-xs font-normal text-slate-500">{unit}</span>
      </p>
    </div>
  );
}
