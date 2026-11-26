import { useReducedMotion } from '../../hooks/useReducedMotion'

export function Marquee({ items = [], separator = '—', className = '' }) {
  const reducedMotion = useReducedMotion()
  const content = items.map((item, index) => (
    <span key={`${item}-${index}`} className="flex shrink-0 items-center gap-8 px-6">
      <span>{item}</span>
      <span className="text-accent">{separator}</span>
    </span>
  ))

  if (reducedMotion) {
    return (
      <div className={`overflow-hidden border-y border-white/10 py-5 ${className}`}>
        <div className="flex flex-wrap justify-center gap-4 text-xs font-semibold uppercase tracking-[0.2em] text-paper/70">
          {items.map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className={`overflow-hidden border-y border-white/10 py-5 ${className}`}>
      <div className="flex w-max animate-marquee font-display text-sm font-medium uppercase tracking-[0.18em] text-paper/70 sm:text-base">
        <div className="flex shrink-0">{content}</div>
        <div className="flex shrink-0" aria-hidden="true">
          {content}
        </div>
      </div>
    </div>
  )
}

export default Marquee
