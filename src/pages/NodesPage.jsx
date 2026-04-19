import { useState } from 'react';
import mockData from '../data/mockData.json';
import NodeCard from '../components/nodes/NodeCard.jsx';

export default function NodesPage() {
  const [detail, setDetail] = useState(null);

  return (
    <div className="space-y-8">
      <header>
        <p className="text-sm font-medium text-cyan-300/90">Nodes</p>
        <h2 className="mt-1 font-display text-3xl font-bold text-white">Edge sensing fleet</h2>
        <p className="mt-2 max-w-2xl text-slate-400">
          Field nodes stream calibrated payloads into their mapped domains — battery and RF health
          surfaced inline.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        {mockData.nodes.map((n) => (
          <NodeCard key={n.id} node={n} onViewDetails={setDetail} />
        ))}
      </div>

      {detail && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
          <button
            type="button"
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            aria-label="Close"
            onClick={() => setDetail(null)}
          />
          <div className="relative w-full max-w-md glass rounded-3xl p-6 border border-cyan-400/20 shadow-glow animate-fade-in">
            <h3 className="font-display text-xl font-semibold text-white">{detail.name}</h3>
            <p className="mt-1 text-sm text-slate-400">{detail.connectedDomainTitle}</p>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <Detail label="PM2.5" value={`${detail.pm25} µg/m³`} />
              <Detail label="PM10" value={`${detail.pm10} µg/m³`} />
              <Detail label="CO" value={`${detail.co} ppm`} />
              <Detail label="Temperature" value={`${detail.temperature} °C`} />
              <Detail label="Humidity" value={`${detail.humidity}%`} />
              <Detail label="Battery" value={`${detail.battery}%`} />
            </dl>
            <button
              type="button"
              onClick={() => setDetail(null)}
              className="mt-6 w-full rounded-xl bg-white/10 border border-white/15 py-2.5 text-sm font-medium text-white hover:bg-white/15"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div className="rounded-xl bg-white/5 border border-white/10 px-3 py-2">
      <dt className="text-[11px] uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className="mt-1 font-mono text-cyan-100">{value}</dd>
    </div>
  );
}
