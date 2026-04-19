import { NavLink } from 'react-router-dom';
import {
  Activity,
  BellRing,
  Hexagon,
  LayoutDashboard,
  LineChart,
  RadioTower,
} from 'lucide-react';

const nav = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/domains', label: 'Domains', icon: Hexagon },
  { to: '/nodes', label: 'Nodes', icon: RadioTower },
  { to: '/analytics', label: 'Analytics', icon: LineChart },
  { to: '/alerts', label: 'Alerts', icon: BellRing },
];

export default function Sidebar({ meta }) {
  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-white/[0.06] bg-slate-950/40 backdrop-blur-xl">
      <div className="p-6 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-violet-500/20 border border-cyan-400/30 text-cyan-200 shadow-glow">
            <Activity className="h-5 w-5" />
          </span>
          <div>
            <p className="font-display font-semibold text-white tracking-tight">{meta.systemName}</p>
            <p className="text-xs text-slate-500">Environmental OS</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {nav.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-500/15 to-violet-500/10 text-cyan-100 border border-cyan-400/20 shadow-glow'
                  : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`
            }
          >
            <Icon className="h-4 w-4 opacity-80" strokeWidth={1.75} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/[0.06]">
        <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
          <p className="text-xs text-slate-500 uppercase tracking-wider">Fleet health</p>
          <p className="mt-2 text-2xl font-display font-bold text-white">Stable</p>
          <p className="mt-1 text-xs text-slate-500">Synthetic edge mesh · demo</p>
        </div>
      </div>
    </aside>
  );
}
