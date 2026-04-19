import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import mockData from '../data/mockData.json';

const periods = [
  { id: 'daily', label: 'Daily' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
];

const metrics = [
  { id: 'pm', label: 'PM2.5 trend' },
  { id: 'co', label: 'CO trend' },
  { id: 'temp', label: 'Temperature' },
  { id: 'humidity', label: 'Humidity' },
];

const colors = {
  d1: '#22d3ee',
  d2: '#a78bfa',
  d3: '#34d399',
};

export default function AnalyticsPage() {
  const [period, setPeriod] = useState('daily');
  const [metric, setMetric] = useState('pm');

  const dataset = useMemo(() => {
    const bucket = mockData.analytics[period];
    return bucket[metric] || [];
  }, [period, metric]);

  const radial = mockData.analytics.radial;

  return (
    <div className="space-y-8">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-sm font-medium text-sky-300/90">Analytics</p>
          <h2 className="mt-1 font-display text-3xl font-bold text-white">Cross-domain comparison</h2>
          <p className="mt-2 max-w-2xl text-slate-400">
            Switch cadence and metric families to inspect how each domain diverges — built on clean
            mock series for presentation.
          </p>
        </div>
        <TabGroup
          items={periods}
          active={period}
          onChange={setPeriod}
        />
      </header>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 glass rounded-3xl p-6 border border-white/[0.07]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="font-display text-lg font-semibold text-white">Temporal overlay</h3>
              <p className="text-sm text-slate-500">Aligned axes · legend pinned</p>
            </div>
            <TabGroup items={metrics} active={metric} onChange={setMetric} dense />
          </div>
          <div className="h-[320px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dataset} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="4 8" stroke="rgba(148,163,184,0.08)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="d1" name="Domain 1" stroke={colors.d1} strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="d2" name="Domain 2" stroke={colors.d2} strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="d3" name="Domain 3" stroke={colors.d3} strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-3xl p-6 border border-white/[0.07] flex flex-col">
          <h3 className="font-display text-lg font-semibold text-white">Composite health</h3>
          <p className="text-sm text-slate-500 mb-2">Radial scores · synthetic index</p>
          <div className="flex-1 min-h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius="20%"
                outerRadius="100%"
                data={radial}
                startAngle={90}
                endAngle={-270}
              >
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <RadialBar background dataKey="value" cornerRadius={10} />
                <Legend
                  layout="horizontal"
                  verticalAlign="bottom"
                  align="center"
                  wrapperStyle={{ fontSize: 11, color: '#94a3b8' }}
                />
                <Tooltip />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="glass rounded-3xl p-6 border border-white/[0.07]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="font-display text-lg font-semibold text-white">Bar distribution</h3>
            <p className="text-sm text-slate-500">Same dataset · alternate encoding</p>
          </div>
        </div>
        <div className="h-[300px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dataset} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="4 8" stroke="rgba(148,163,184,0.08)" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="d1" name="Domain 1" fill={colors.d1} radius={[6, 6, 0, 0]} opacity={0.9} />
              <Bar dataKey="d2" name="Domain 2" fill={colors.d2} radius={[6, 6, 0, 0]} opacity={0.9} />
              <Bar dataKey="d3" name="Domain 3" fill={colors.d3} radius={[6, 6, 0, 0]} opacity={0.9} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}

function TabGroup({ items, active, onChange, dense }) {
  return (
    <div
      className={`inline-flex flex-wrap rounded-2xl border border-white/10 bg-black/25 p-1 ${
        dense ? 'gap-0.5' : 'gap-1'
      }`}
    >
      {items.map((item) => {
        const isOn = item.id === active;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={`rounded-xl px-3 py-1.5 text-xs sm:text-sm font-medium transition-all ${
              isOn
                ? 'bg-gradient-to-r from-cyan-500/25 to-violet-500/20 text-white border border-cyan-400/25 shadow-glow'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
