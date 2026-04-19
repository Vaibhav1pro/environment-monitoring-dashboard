import mockData from '../data/mockData.json';
import AlertCard from '../components/alerts/AlertCard.jsx';
import StatusBadge from '../components/ui/StatusBadge.jsx';

export default function AlertsPage() {
  return (
    <div className="space-y-8">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <p className="text-sm font-medium text-rose-300/90">Alerts</p>
          <h2 className="mt-1 font-display text-3xl font-bold text-white">Anomaly stream</h2>
          <p className="mt-2 max-w-2xl text-slate-400">
            Severity-coded incidents synthesized from threshold templates — ideal for judging visual
            hierarchy in review sessions.
          </p>
        </div>
        <div className="glass rounded-2xl px-5 py-4 flex flex-wrap gap-3 border border-white/10">
          <LegendChip label="Low" status="low" />
          <LegendChip label="Medium" status="medium" />
          <LegendChip label="High" status="high" />
        </div>
      </header>

      <div className="grid gap-4 max-w-4xl">
        {mockData.alerts.map((a) => (
          <AlertCard key={a.id} alert={a} />
        ))}
      </div>
    </div>
  );
}

function LegendChip({ label, status }) {
  return (
    <div className="flex items-center gap-2">
      <StatusBadge status={status} />
      <span className="text-xs text-slate-500">{label}</span>
    </div>
  );
}
