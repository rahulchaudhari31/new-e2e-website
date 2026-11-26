import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services } from '../../../data/services'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { imageSrcSet } from '../../../lib/images'
import { Reveal } from '../../ui/Reveal'

export function ServiceList() {
  const listRef = useRef(null)
  const boundsRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const [active, setActive] = useState(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 240, damping: 26 })
  const y = useSpring(rawY, { stiffness: 240, damping: 26 })

  const refreshBounds = () => {
    if (!listRef.current) return
    boundsRef.current = listRef.current.getBoundingClientRect()
  }

  const movePreview = (event) => {
    const bounds = boundsRef.current
    if (!bounds) return
    rawX.set(event.clientX - bounds.left)
    rawY.set(event.clientY - bounds.top)
  }

  const placePreview = (service, element) => {
    setActive(service)
    if (!element) return
    refreshBounds()
    const bounds = boundsRef.current
    if (!bounds) return
    const rowBounds = element.getBoundingClientRect()
    rawX.set(rowBounds.left + rowBounds.width * 0.68 - bounds.left)
    rawY.set(rowBounds.top + rowBounds.height / 2 - bounds.top)
  }

  const clearPreview = () => {
    boundsRef.current = null
    setActive(null)
  }

  return (
    <div
      ref={listRef}
      className="relative"
      onPointerEnter={refreshBounds}
      onPointerMove={reducedMotion ? undefined : movePreview}
      onPointerLeave={clearPreview}
    >
      <ul className="border-t border-ink/15">
        {services.map((service, index) => {
          const isActive = active?.id === service.id
          return (
            <Reveal as="li" key={service.id} delay={(index % 4) * 0.04}>
              <Link
                to={service.href}
                data-service-row={service.id}
                onMouseEnter={(event) => placePreview(service, event.currentTarget)}
                onFocus={(event) => placePreview(service, event.currentTarget)}
                onBlur={() => setActive(null)}
                className={`group grid gap-4 border-b border-ink/15 py-7 transition-colors duration-500 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-8 ${
                  isActive ? 'text-accent' : 'text-ink'
                }`}
              >
                <span className="font-display text-sm text-ink/65">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="max-w-[22ch] text-[clamp(1.7rem,4vw,3.75rem)] font-semibold leading-[0.98] tracking-display">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/55">{service.tagline}</p>
                </div>
                <ArrowUpRight
                  size={22}
                  strokeWidth={1.5}
                  className="hidden justify-self-end transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 sm:block"
                />
              </Link>
            </Reveal>
          )
        })}
      </ul>

      <AnimatePresence>
        {active && (
          <motion.div
            aria-hidden="true"
            data-service-preview={active.id}
            className="pointer-events-none absolute left-0 top-0 z-20 hidden lg:block"
            style={{ x: reducedMotion ? rawX : x, y: reducedMotion ? rawY : y }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: reducedMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="w-72 -translate-x-1/2 -translate-y-1/2 border border-accent/60 bg-ink p-2 shadow-2xl">
              <img
                src={active.image.src}
                srcSet={imageSrcSet(active.image, [320, 600])}
                sizes="288px"
                alt=""
                width={active.image.width}
                height={active.image.height}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
              <p className="px-2 pb-1 pt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-teal">
                {active.title}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default ServiceList
