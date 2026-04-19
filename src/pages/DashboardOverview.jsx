import {
  Bell,
  Cpu,
  Database,
  Droplets,
  Flame,
  Hexagon,
  Layers,
  RadioTower,
  ShieldCheck,
  Thermometer,
  Wind,
  Zap,
} from 'lucide-react';
import mockData from '../data/mockData.json';
import SummaryCard from '../components/ui/SummaryCard.jsx';
import MetricCard from '../components/ui/MetricCard.jsx';
import TrendChart from '../components/charts/TrendChart.jsx';
import AlertCard from '../components/alerts/AlertCard.jsx';
import StatusBadge from '../components/ui/StatusBadge.jsx';
import { Skeleton } from '../components/ui/Skeleton.jsx';
import { useDeferredReady } from '../hooks/useDeferredReady.js';

const { summary, trendSeries, alerts, systemStatus, meta } = mockData;

export default function DashboardOverview() {
  const ready = useDeferredReady(380);

  return (
    <div className="space-y-8">
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-sm font-medium text-cyan-300/90">Dashboard overview</p>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight">
            <span className="text-gradient">Ambient intelligence</span>
            <span className="text-slate-100"> at a glance</span>
          </h2>
          <p className="mt-3 max-w-2xl text-slate-400 leading-relaxed">
            Unified visibility across particulates, gases, and microclimate signals — tuned for demo
            showcases with cinematic clarity.
          </p>
        </div>
        <div className="glass rounded-2xl px-5 py-4 border border-cyan-400/15 shadow-glow">
          <p className="text-xs uppercase tracking-widest text-slate-500">System pulse</p>
          <p className="mt-1 text-2xl font-display font-semibold text-white">{meta.uptimePercent}%</p>
          <p className="text-xs text-slate-500">rolling 30d availability</p>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {!ready ? (
          <>
            <Skeleton className="h-28 rounded-2xl" />
            <Skeleton className="h-28 rounded-2xl" />
            <Skeleton className="h-28 rounded-2xl" />
            <Skeleton className="h-28 rounded-2xl" />
          </>
        ) : (
          <>
            <SummaryCard
              title="Total domains"
              value={String(summary.totalDomains)}
              hint="Segmented air zones"
              icon={Hexagon}
              trend="+0 new today"
            />
            <SummaryCard
              title="Total nodes"
              value={String(summary.totalNodes)}
              hint="Edge sensing endpoints"
              icon={RadioTower}
              trend="Mesh latency nominal"
            />
            <SummaryCard
              title="Sensor parameters"
              value={String(summary.totalParameters)}
              hint="4 metrics × 3 domains"
              icon={Layers}
            />
            <SummaryCard
              title="Active alerts"
              value={String(summary.activeAlerts)}
              hint="Across all domains"
              icon={Bell}
            />
          </>
        )}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <HealthCard
          title="Air quality index"
          score={72}
          caption="Blended PM2.5 / PM10 weighting"
          status="warning"
        />
        <HealthCard
          title="Gas safety"
          score={91}
          caption="CO within regulated exposure curve"
          status="normal"
        />
        <HealthCard
          title="Thermal comfort"
          score={84}
          caption="Temp & humidity coupling stable"
          status="normal"
        />
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <div className="glass rounded-3xl p-6 border border-white/[0.07]">
          <header className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-white">Micro-trends</h3>
              <p className="text-sm text-slate-500">Last 24h synthetic telemetry</p>
            </div>
            <span className="text-xs text-slate-500 rounded-full border border-white/10 px-3 py-1">
              UTC sampling
            </span>
          </header>
          <div className="grid gap-4 sm:grid-cols-2">
            <MiniBlock
              title="Particulates (PM2.5)"
              color="#22d3ee"
              gid="pm"
              labels={trendSeries.labels}
              data={trendSeries.pm25}
            />
            <MiniBlock
              title="Carbon monoxide"
              color="#fbbf24"
              gid="co"
              labels={trendSeries.labels}
              data={trendSeries.co}
            />
            <MiniBlock
              title="Temperature"
              color="#a78bfa"
              gid="tp"
              labels={trendSeries.labels}
              data={trendSeries.temp}
            />
            <MiniBlock
              title="Humidity"
              color="#34d399"
              gid="hm"
              labels={trendSeries.labels}
              data={trendSeries.humidity}
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="glass rounded-3xl p-6 border border-white/[0.07]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-semibold text-white">Recent alerts</h3>
              <span className="text-xs text-slate-500">{alerts.length} total</span>
            </div>
            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1 custom-scrollbar">
              {alerts.slice(0, 4).map((a) => (
                <AlertCard key={a.id} alert={a} />
              ))}
            </div>
          </div>

          <div className="glass rounded-3xl p-6 border border-white/[0.07]">
            <h3 className="font-display text-lg font-semibold text-white mb-1">System status</h3>
            <p className="text-sm text-slate-500 mb-4">Core services · demo posture</p>
            <ul className="space-y-3">
              <StatusRow label="Ingestion pipeline" value={systemStatus.ingestion} icon={Zap} />
              <StatusRow label="Edge mesh" value={systemStatus.edgeMesh} icon={Cpu} />
              <StatusRow label="Time-series store" value={systemStatus.storage} icon={Database} />
              <StatusRow label="ML anomaly path" value={systemStatus.mlPipeline} icon={ShieldCheck} />
            </ul>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard icon={Wind} label="Avg PM2.5" value="27 µg/m³" sub="Rolling 6h mean" />
        <MetricCard
          icon={Flame}
          label="Peak CO"
          value="2.4 ppm"
          sub="Industrial zone spike"
          accentClass="text-amber-300"
        />
        <MetricCard
          icon={Thermometer}
          label="Mean temp"
          value="24.3 °C"
          sub="Comfort band ±1.2°C"
          accentClass="text-violet-300"
        />
        <MetricCard
          icon={Droplets}
          label="Mean RH"
          value="52%"
          sub="Balanced across domains"
          accentClass="text-emerald-300"
        />
      </section>
    </div>
  );
}

function MiniBlock({ title, labels, data, color, gid }) {
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-black/20 p-3 hover:border-cyan-400/20 transition-colors">
      <p className="text-xs font-medium text-slate-400 mb-2">{title}</p>
      <TrendChart labels={labels} data={data} color={color} height={110} gradientId={gid} />
    </div>
  );
}

function HealthCard({ title, score, caption, status }) {
  return (
    <div className="glass glass-hover rounded-3xl p-5 flex flex-col gap-4 relative overflow-hidden">
      <div className="absolute right-0 top-0 h-32 w-32 bg-gradient-to-br from-cyan-500/10 to-transparent blur-2xl" />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <p className="mt-2 text-4xl font-display font-bold text-white">{score}</p>
          <p className="mt-1 text-xs text-slate-500 leading-relaxed max-w-[14rem]">{caption}</p>
        </div>
        <StatusBadge status={status} />
      </div>
      <div className="relative h-1.5 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 transition-all duration-700"
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}

function StatusRow({ label, value, icon: Icon }) {
  return (
    <li className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
      <span className="flex items-center gap-2 text-sm text-slate-300">
        <Icon className="h-4 w-4 text-cyan-400/90" strokeWidth={1.75} />
        {label}
      </span>
      <StatusBadge status={value} />
    </li>
  );
}
