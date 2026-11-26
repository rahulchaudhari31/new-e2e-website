import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const finePointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function CustomCursor() {
  const [enabled, setEnabled] = useState(finePointer)
  const [variant, setVariant] = useState('default')
  const x = useMotionValue(-120)
  const y = useMotionValue(-120)
  const dotX = useSpring(x, { stiffness: 700, damping: 42, mass: 0.25 })
  const dotY = useSpring(y, { stiffness: 700, damping: 42, mass: 0.25 })
  const ringX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.4 })
  const ringY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.4 })

  useEffect(() => {
    const hover = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setEnabled(hover.matches && !reduced.matches)

    hover.addEventListener('change', update)
    reduced.addEventListener('change', update)
    return () => {
      hover.removeEventListener('change', update)
      reduced.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return undefined
    const root = document.documentElement
    root.classList.add('custom-cursor-active')
    return () => root.classList.remove('custom-cursor-active')
  }, [enabled])

  useEffect(() => {
    if (!enabled) return undefined

    const onMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }
    const onOver = (event) => {
      const target = event.target
      const next =
        target instanceof Element && target.closest('[data-cursor="view"]')
          ? 'view'
          : target instanceof Element && target.closest('a, button, [role="button"], input, select, textarea')
            ? 'link'
            : 'default'
      setVariant((current) => (current === next ? current : next))
    }
    const onLeave = () => {
      x.set(-120)
      y.set(-120)
      setVariant('default')
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    document.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[120]">
      <motion.span
        className="absolute left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
        style={{ x: dotX, y: dotY }}
      />
      <motion.span
        className="absolute left-0 top-0 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-accent/80 mix-blend-difference"
        style={{ x: ringX, y: ringY }}
        animate={{ scale: variant === 'view' ? 1.9 : variant === 'link' ? 1.45 : 1 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <span
          className={`font-display text-[9px] font-semibold uppercase tracking-[0.12em] text-paper transition-opacity duration-200 ${
            variant === 'view' ? 'opacity-100' : 'opacity-0'
          }`}
        >
          View
        </span>
      </motion.span>
    </div>
  )
}

export default CustomCursor
