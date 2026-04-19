import mockData from '../data/mockData.json';
import DomainCard from '../components/domains/DomainCard.jsx';

export default function DomainsPage() {
  return (
    <div className="space-y-8">
      <header>
        <p className="text-sm font-medium text-violet-300/90">Domains</p>
        <h2 className="mt-1 font-display text-3xl font-bold text-white">Spatial air zones</h2>
        <p className="mt-2 max-w-2xl text-slate-400">
          Each domain bundles PM, CO, temperature, and humidity with its own visual identity for
          rapid situational parsing.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        {mockData.domains.map((d) => (
          <DomainCard key={d.id} domain={d} />
        ))}
      </div>
    </div>
  );
}
