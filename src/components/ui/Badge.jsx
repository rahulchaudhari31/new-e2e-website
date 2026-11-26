export function Badge({ children, tone = 'ink', className = '' }) {
  const tones = {
    ink: 'border-white/15 text-paper',
    accent: 'border-accent/50 text-accent',
    teal: 'border-teal/50 text-teal',
    light: 'border-ink/15 text-ink',
  }

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] ${tones[tone] ?? tones.ink} ${className}`}
    >
      {children}
    </span>
  )
}

export default Badge
