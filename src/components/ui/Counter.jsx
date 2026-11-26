import { useEffect, useRef } from 'react'
import { useInView } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function Counter({ value, display, prefix = '', suffix = '', duration = 1600, className = '' }) {
  const ref = useRef(null)
  const displayRef = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const node = displayRef.current
    if (!node) return undefined

    if (display || reducedMotion || !inView) {
      node.textContent = display ?? value.toLocaleString()
      return undefined
    }

    let frame
    const start = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      node.textContent = Math.round(value * eased).toLocaleString()

      if (progress < 1) frame = window.requestAnimationFrame(tick)
    }

    frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [display, inView, value, duration, reducedMotion])

  return (
    <span ref={ref} className={className} aria-label={display ?? `${prefix}${value}${suffix}`}>
      {prefix}
      <span ref={displayRef}>{display ?? '0'}</span>
      {suffix}
    </span>
  )
}

export default Counter
