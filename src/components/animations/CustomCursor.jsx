import { useEffect, useState } from 'react'
import { motion, useMotionValue } from 'framer-motion'

const finePointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function CustomCursor() {
  const [enabled, setEnabled] = useState(finePointer)
  const x = useMotionValue(-20)
  const y = useMotionValue(-20)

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

    const onMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }
    const onLeave = () => {
      x.set(-20)
      y.set(-20)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)

    return () => {
      root.classList.remove('custom-cursor-active')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <motion.span
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[120] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
      style={{ x, y }}
    />
  )
}

export default CustomCursor
