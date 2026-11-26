import { AnimatePresence, motion } from 'framer-motion'
import { Check, Loader2 } from 'lucide-react'
import { useReducedMotion } from '../../../hooks/useReducedMotion'

export function SubmitButton({ status = 'idle', children }) {
  const reducedMotion = useReducedMotion()
  const sending = status === 'sending'

  return (
    <motion.button
      type="submit"
      disabled={sending}
      whileHover={reducedMotion ? undefined : { y: -2 }}
      whileTap={reducedMotion ? undefined : { scale: 0.98 }}
      className="inline-flex min-w-[170px] items-center justify-center gap-3 rounded-full border border-accent bg-accent px-7 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-[#ff7445] disabled:opacity-70"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={status}
          initial={reducedMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: reducedMotion ? 0 : 0.2 }}
          className="inline-flex items-center gap-3"
        >
          {sending && <Loader2 size={16} className="animate-spin" />}
          {status === 'success' && <Check size={16} />}
          {sending ? 'Sending...' : status === 'error' ? 'Try again' : children}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}

export default SubmitButton
