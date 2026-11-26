import { useState } from 'react'
import { motion } from 'framer-motion'
import { Monitor, Smartphone, Tablet } from 'lucide-react'
import { useReducedMotion } from '../../../hooks/useReducedMotion'

const devices = [
  { id: 'desktop', label: 'Desktop', icon: Monitor, width: 'w-full', columns: 'sm:grid-cols-3' },
  { id: 'tablet', label: 'Tablet', icon: Tablet, width: 'w-full max-w-[560px]', columns: 'grid-cols-2' },
  { id: 'mobile', label: 'Mobile', icon: Smartphone, width: 'w-full max-w-[300px]', columns: 'grid-cols-1' },
]

export function DeviceSwitcher() {
  const reducedMotion = useReducedMotion()
  const [activeId, setActiveId] = useState('desktop')
  const active = devices.find((device) => device.id === activeId) ?? devices[0]
  const Icon = active.icon

  return (
    <div className="border border-ink/15 bg-ink p-6 text-paper sm:p-10" data-device-switcher>
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Preview device">
          {devices.map((device) => {
            const DeviceIcon = device.icon
            const selected = device.id === activeId
            return (
              <button
                key={device.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveId(device.id)}
                className={`inline-flex items-center gap-2 border px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${
                  selected
                    ? 'border-accent text-accent'
                    : 'border-white/15 text-paper/65 hover:border-teal hover:text-teal'
                }`}
              >
                <DeviceIcon size={15} strokeWidth={1.6} />
                {device.label}
              </button>
            )
          })}
        </div>
        <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/65">
          <Icon size={15} />
          {active.label} view
        </p>
      </div>

      <div className="mt-9 flex justify-center">
        <motion.div
          layout={!reducedMotion}
          transition={{ layout: { duration: reducedMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] } }}
          className={`${active.width} mx-auto border border-white/15 bg-ink-soft/60 p-3`}
        >
          <div className="flex items-center gap-1.5 border-b border-white/10 pb-3">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="h-2 w-2 rounded-full bg-teal" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="ml-3 h-2 w-24 rounded-full bg-white/10" />
          </div>

          <motion.div
            layout={!reducedMotion}
            className={`mt-5 grid gap-3 ${active.columns}`}
          >
            <motion.div layout={!reducedMotion} className="min-h-[140px] border border-white/10 bg-white/[0.04] p-4">
              <span className="block h-2 w-12 rounded-full bg-accent" />
              <span className="mt-5 block h-5 w-4/5 rounded-full bg-white/20" />
              <span className="mt-3 block h-2 w-2/3 rounded-full bg-white/10" />
            </motion.div>
            {[0, 1].map((item) => (
              <motion.div
                layout={!reducedMotion}
                key={item}
                className="min-h-[140px] border border-white/10 bg-white/[0.02] p-4"
              >
                <span className="block aspect-square w-10 rounded-full bg-teal/25" />
                <span className="mt-5 block h-2 w-4/5 rounded-full bg-white/15" />
                <span className="mt-3 block h-2 w-1/2 rounded-full bg-white/10" />
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <span className="h-2 w-20 rounded-full bg-white/10" />
            <span className="h-7 w-24 rounded-full bg-accent/80" />
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default DeviceSwitcher
