import { Menu, Search, Sparkles } from 'lucide-react';
import { formatTime } from '../../lib/format.js';

export default function TopNavbar({ meta, onMenu }) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-white/[0.06] bg-slate-950/70 backdrop-blur-xl px-4 sm:px-6 py-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onMenu}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500 font-semibold">Live canopy</p>
          <h1 className="font-display text-lg sm:text-xl font-semibold text-white truncate">
            Environmental intelligence
          </h1>
        </div>
      </div>

      <div className="hidden md:flex flex-1 max-w-md mx-4">
        <label className="relative w-full group">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
          <input
            type="search"
            placeholder="Search domains, nodes, metrics…"
            className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-2.5 pl-10 pr-3 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
          />
        </label>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <span className="hidden sm:inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-200">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          All nodes online
        </span>
        <div className="hidden sm:flex flex-col items-end text-xs text-slate-500">
          <span className="inline-flex items-center gap-1 text-cyan-200/90">
            <Sparkles className="h-3.5 w-3.5" />
            v{meta.version}
          </span>
          <span>Synced {formatTime(meta.lastSync)}</span>
        </div>
        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 p-[2px] shadow-glow">
          <div className="h-full w-full rounded-[14px] bg-slate-900 flex items-center justify-center text-xs font-bold text-white">
            AS
          </div>
        </div>
      </div>
    </header>
  );
}
