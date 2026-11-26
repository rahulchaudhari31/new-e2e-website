import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Counter } from '../../ui/Counter'
import { useReducedMotion } from '../../../hooks/useReducedMotion'

export function FunnelVisualization({ funnel }) {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  const inView = useInView(ref, { once: true, amount: 0.25 })

  return (
    <div ref={ref} data-funnel>
      <p className="eyebrow text-ink/65">{funnel.eyebrow}</p>
      <h3 className="mt-4 text-3xl tracking-tight sm:text-4xl">{funnel.title}</h3>

      <ul className="mt-10 grid gap-px border border-ink/15 bg-ink/15">
        {funnel.stages.map((stage, index) => (
          <li key={stage.id} className="grid gap-3 bg-paper p-5 sm:grid-cols-[100px_minmax(0,1fr)_110px] sm:items-center">
            <div>
              <p className="font-display text-lg tracking-display">{stage.label}</p>
              <p className="mt-1 text-[11px] text-ink/65">{stage.caption}</p>
            </div>
            <div className="relative h-10 overflow-hidden border border-ink/15 bg-ink/5">
              <motion.div
                className="h-full w-full origin-left bg-teal/70 will-change-transform"
                initial={{ scaleX: reducedMotion ? stage.fill / 100 : 0 }}
                animate={{ scaleX: inView || reducedMotion ? stage.fill / 100 : 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.8,
                  delay: reducedMotion ? 0 : index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </div>
            <Counter
              value={stage.value}
              suffix={stage.suffix}
              className="font-display text-2xl tracking-display text-accent sm:text-right"
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ServiceChips({ chips }) {
  const [activeId, setActiveId] = useState(chips[0].id)
  const active = chips.find((chip) => chip.id === activeId) ?? chips[0]

  return (
    <div className="mt-12" data-service-chips>
      <p className="eyebrow text-ink/65">Services in any combination</p>
      <div role="group" aria-label="Marketing services" className="mt-5 flex flex-wrap gap-2">
        {chips.map((chip) => {
          const selected = chip.id === activeId
          return (
            <button
              key={chip.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setActiveId(chip.id)}
              className={`rounded-full border px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
                selected
                  ? 'border-accent bg-accent text-ink'
                  : 'border-ink/15 text-ink/60 hover:border-accent hover:text-accent'
              }`}
            >
              {chip.label}
            </button>
          )
        })}
      </div>
      <p aria-live="polite" className="mt-6 max-w-2xl text-sm leading-relaxed text-ink/60">
        {active.detail}
      </p>
    </div>
  )
}

export default FunnelVisualization
