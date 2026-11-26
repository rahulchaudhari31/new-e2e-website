import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useReducedMotion } from '../../../hooks/useReducedMotion'

function MiniMockup({ kind }) {
  return (
    <div className="mt-8 border border-white/10 bg-ink-soft/50 p-4 sm:p-6">
      <div className="flex items-center gap-1.5 border-b border-white/10 pb-4">
        <span className="h-2 w-2 rounded-full bg-accent" />
        <span className="h-2 w-2 rounded-full bg-teal" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
      </div>

      {kind === 'brochure' && (
        <div className="mt-5 grid gap-4 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
          <div>
            <span className="block h-3 w-16 rounded-full bg-accent" />
            <span className="mt-4 block h-5 w-4/5 rounded-full bg-white/25" />
            <span className="mt-3 block h-2 w-2/3 rounded-full bg-white/10" />
            <span className="mt-6 block h-8 w-28 rounded-full bg-accent/70" />
          </div>
          <div className="aspect-[4/3] bg-gradient-to-br from-teal/25 to-white/5" />
        </div>
      )}

      {kind === 'cms' && (
        <div className="mt-5 grid grid-cols-[70px_minmax(0,1fr)] gap-4 sm:grid-cols-[110px_minmax(0,1fr)]">
          <div className="space-y-2 border-r border-white/10 pr-3">
            {[0, 1, 2, 3].map((item) => (
              <span key={item} className="block h-2 rounded-full bg-white/10" />
            ))}
          </div>
          <div className="space-y-3">
            <span className="block h-3 w-1/3 rounded-full bg-accent" />
            {[0, 1, 2].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="h-8 w-8 rounded bg-teal/20" />
                <span className="h-2 flex-1 rounded-full bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      )}

      {kind === 'static' && (
        <div className="mt-5">
          <span className="block h-3 w-20 rounded-full bg-accent" />
          <span className="mt-4 block h-5 w-3/5 rounded-full bg-white/25" />
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[0, 1, 2].map((item) => (
              <span key={item} className="block aspect-square rounded bg-white/[0.06]" />
            ))}
          </div>
        </div>
      )}

      {kind === 'ecommerce' && (
        <div className="mt-5">
          <div className="flex items-center justify-between">
            <span className="block h-3 w-20 rounded-full bg-accent" />
            <span className="block h-7 w-20 rounded-full border border-teal/50 bg-teal/10" />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[0, 1, 2, 3].map((item) => (
              <div key={item} className="border border-white/10 p-2">
                <span className="block aspect-square bg-white/[0.06]" />
                <span className="mt-2 block h-2 rounded-full bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export function WebsiteTypeTabs({ types }) {
  const reducedMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const active = types[activeIndex]

  const onKeyDown = (event) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    let next = activeIndex
    if (event.key === 'ArrowRight') next = (activeIndex + 1) % types.length
    if (event.key === 'ArrowLeft') next = (activeIndex - 1 + types.length) % types.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = types.length - 1
    setActiveIndex(next)
    document.getElementById(`website-type-tab-${types[next].id}`)?.focus()
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
      <div>
        <div role="tablist" aria-label="Website types" onKeyDown={onKeyDown} className="grid gap-2">
          {types.map((type, index) => {
            const selected = index === activeIndex
            return (
              <button
                key={type.id}
                type="button"
                role="tab"
                id={`website-type-tab-${type.id}`}
                aria-controls={`website-type-panel-${type.id}`}
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                className={`group flex items-center justify-between gap-4 border px-5 py-5 text-left transition-colors duration-300 ${
                  selected ? 'border-accent bg-accent/5 text-accent' : 'border-ink/15 text-ink/60 hover:border-accent/60'
                }`}
              >
                <span className="font-display text-lg tracking-display sm:text-xl">{type.label}</span>
                <span className="font-display text-xs text-ink/65">{String(index + 1).padStart(2, '0')}</span>
              </button>
            )
          })}
        </div>
        <p className="mt-6 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/65">
          Use arrow keys to move between types
          <ArrowRight size={13} />
        </p>
      </div>

      <div
        role="tabpanel"
        id={`website-type-panel-${active.id}`}
        aria-labelledby={`website-type-tab-${active.id}`}
        tabIndex={0}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow text-accent">Website type</p>
            <h3 className="mt-4 text-3xl tracking-tight sm:text-4xl">{active.title}</h3>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/60">{active.body}</p>
            <MiniMockup kind={active.mockup} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default WebsiteTypeTabs
