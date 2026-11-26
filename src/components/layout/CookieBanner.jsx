import { useState } from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const KEY = 'e2e-cookie-consent'

const readChoice = () => {
  try {
    return window.localStorage.getItem(KEY)
  } catch {
    return null
  }
}

export function CookieBanner() {
  const reducedMotion = useReducedMotion()
  const [choice, setChoice] = useState(readChoice)

  const choose = (value) => {
    try {
      window.localStorage.setItem(KEY, value)
    } catch {
      return undefined
    }
    setChoice(value)
    return undefined
  }

  if (choice) return null

  return (
    <motion.aside
      role="region"
      aria-label="Cookie consent"
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-5 left-5 z-40 max-w-sm border border-white/15 bg-ink-soft/95 p-5 shadow-2xl backdrop-blur"
    >
      <p className="eyebrow text-teal">A quick note</p>
      <p className="mt-3 text-sm leading-relaxed text-paper/70">
        We use essential storage to keep this site working. You can decline anything non-essential.
      </p>
      <div className="mt-5 flex gap-3">
        <button
          type="button"
          onClick={() => choose('accepted')}
          className="rounded-full border border-accent bg-accent px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => choose('declined')}
          className="rounded-full border border-white/20 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-paper/70 transition-colors hover:border-teal hover:text-teal"
        >
          Decline
        </button>
      </div>
    </motion.aside>
  )
}

export default CookieBanner
