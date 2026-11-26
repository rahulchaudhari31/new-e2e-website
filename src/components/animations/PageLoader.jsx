import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { site } from '../../data/site'

const KEY = 'e2e-loader-seen'

const hasSeen = () => {
  try {
    return window.sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

const markSeen = () => {
  try {
    window.sessionStorage.setItem(KEY, '1')
  } catch {
    return undefined
  }
  return undefined
}

export function PageLoader() {
  const [visible, setVisible] = useState(
    () =>
      typeof window !== 'undefined' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      !hasSeen(),
  )

  useEffect(() => {
    if (!visible) return undefined
    const timer = window.setTimeout(() => {
      markSeen()
      setVisible(false)
    }, 1100)
    return () => window.clearTimeout(timer)
  }, [visible])

  const skip = () => {
    markSeen()
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading e2e Cyber Solutions"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[130] flex flex-col items-center justify-center bg-ink"
        >
          <div className="flex gap-1" aria-hidden="true">
            {['e', '2', 'e'].map((letter, index) => (
              <motion.span
                key={`${letter}-${index}`}
                initial={{ opacity: 0, y: 20, rotateX: -60 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`font-display text-6xl font-bold tracking-display sm:text-8xl ${
                  index === 1 ? 'text-accent' : 'text-paper'
                }`}
              >
                {letter}
              </motion.span>
            ))}
          </div>
          <motion.div
            className="mt-8 h-px w-40 origin-left bg-teal"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
          <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-paper/65">
            {site.shortName} cyber solutions
          </p>
          <button
            type="button"
            onClick={skip}
            className="mt-8 border border-white/15 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/65 transition-colors hover:border-accent hover:text-accent"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default PageLoader
