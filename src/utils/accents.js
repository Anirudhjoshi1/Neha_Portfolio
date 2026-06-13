/* ============================================================
   Multi-color accent palette. Each accent provides:
   - tile:  gradient classes for icon tiles / solid fills (use with `bg-gradient-to-br`)
   - from/to: hex stops for SVG gradients (skill rings)
   - soft:  tinted chip background + text (light & dark)
   - ring:  ring color class for active states
   - text:  gradient-text classes
   Cycle through them with accentAt(i) for colorful, cohesive variety.
   ============================================================ */

export const ACCENTS = [
  {
    name: 'violet',
    tile: 'from-violet-500 to-fuchsia-500',
    from: '#8b5cf6',
    to: '#d946ef',
    soft: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-200',
    ring: 'ring-violet-500',
    text: 'from-violet-500 to-fuchsia-500',
  },
  {
    name: 'blue',
    tile: 'from-blue-500 to-cyan-400',
    from: '#3b82f6',
    to: '#22d3ee',
    soft: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-200',
    ring: 'ring-blue-500',
    text: 'from-blue-500 to-cyan-400',
  },
  {
    name: 'emerald',
    tile: 'from-emerald-500 to-teal-400',
    from: '#10b981',
    to: '#2dd4bf',
    soft: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200',
    ring: 'ring-emerald-500',
    text: 'from-emerald-500 to-teal-400',
  },
  {
    name: 'amber',
    tile: 'from-amber-500 to-orange-500',
    from: '#f59e0b',
    to: '#f97316',
    soft: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-200',
    ring: 'ring-amber-500',
    text: 'from-amber-500 to-orange-500',
  },
  {
    name: 'rose',
    tile: 'from-rose-500 to-pink-500',
    from: '#f43f5e',
    to: '#ec4899',
    soft: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-200',
    ring: 'ring-rose-500',
    text: 'from-rose-500 to-pink-500',
  },
  {
    name: 'indigo',
    tile: 'from-indigo-500 to-blue-500',
    from: '#6366f1',
    to: '#3b82f6',
    soft: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-200',
    ring: 'ring-indigo-500',
    text: 'from-indigo-500 to-blue-500',
  },
]

export const accentAt = (i) => ACCENTS[((i % ACCENTS.length) + ACCENTS.length) % ACCENTS.length]
