import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import Sidebar from './Sidebar.jsx';
import TopNavbar from './TopNavbar.jsx';

const mobileLinks = [
  { to: '/', label: 'Overview' },
  { to: '/domains', label: 'Domains' },
  { to: '/nodes', label: 'Nodes' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/alerts', label: 'Alerts' },
];

export default function DashboardLayout({ meta, children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-surface">
      <div className="fixed inset-0 -z-10 bg-orbs grid-bg animate-pulse-slow" />
      <Sidebar meta={meta} />

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-[min(100%,280px)] bg-slate-950/95 border-r border-white/10 p-4 flex flex-col gap-4 animate-fade-in">
            <div className="flex items-center justify-between">
              <p className="font-display font-semibold text-white">Navigate</p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {mobileLinks.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2.5 text-sm font-medium ${
                      isActive
                        ? 'bg-cyan-500/15 text-cyan-100 border border-cyan-400/20'
                        : 'text-slate-400 hover:bg-white/5'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar meta={meta} onMenu={() => setOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
