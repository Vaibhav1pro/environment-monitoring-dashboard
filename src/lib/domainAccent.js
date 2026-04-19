const accents = {
  cyan: {
    ring: 'ring-cyan-400/30',
    border: 'border-cyan-500/20',
    glow: 'shadow-[0_0_40px_-12px_rgba(34,211,238,0.35)]',
    chart: '#22d3ee',
    soft: 'from-cyan-500/15 to-transparent',
    dot: 'bg-cyan-400',
  },
  purple: {
    ring: 'ring-violet-400/30',
    border: 'border-violet-500/20',
    glow: 'shadow-[0_0_40px_-12px_rgba(167,139,250,0.35)]',
    chart: '#a78bfa',
    soft: 'from-violet-500/15 to-transparent',
    dot: 'bg-violet-400',
  },
  emerald: {
    ring: 'ring-emerald-400/30',
    border: 'border-emerald-500/20',
    glow: 'shadow-[0_0_40px_-12px_rgba(52,211,153,0.35)]',
    chart: '#34d399',
    soft: 'from-emerald-500/15 to-transparent',
    dot: 'bg-emerald-400',
  },
};

export function getDomainAccent(key) {
  return accents[key] || accents.cyan;
}
