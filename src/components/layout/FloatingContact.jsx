import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail, MessageCircle, Phone, X } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { site } from '../../data/site'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function FloatingContact() {
  const { pathname } = useLocation()
  const reducedMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const panelRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    const onPointerDown = (event) => {
      if (!panelRef.current?.contains(event.target)) setOpen(false)
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  if (pathname === '/contact') return null

  return (
    <div ref={panelRef} className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            id="quick-contact"
            initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="w-[260px] border border-white/15 bg-ink p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <p className="eyebrow text-teal">Quick contact</p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close quick contact"
                className="grid h-7 w-7 place-items-center text-paper/65 transition-colors hover:text-accent"
              >
                <X size={15} />
              </button>
            </div>
            <ul className="mt-5 grid gap-2">
              <li>
                <a
                  href={site.contact.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 border border-white/10 px-4 py-3 text-sm text-paper/75 transition-colors hover:border-teal hover:text-teal"
                >
                  <MessageCircle size={16} /> WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="flex items-center gap-3 border border-white/10 px-4 py-3 text-sm text-paper/75 transition-colors hover:border-teal hover:text-teal"
                >
                  <Mail size={16} /> Email
                </a>
              </li>
              <li>
                <a
                  href={site.contact.phoneHref}
                  className="flex items-center gap-3 border border-white/10 px-4 py-3 text-sm text-paper/75 transition-colors hover:border-teal hover:text-teal"
                >
                  <Phone size={16} /> {site.contact.phone}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="quick-contact"
        className="inline-flex items-center gap-3 rounded-full border border-accent bg-accent px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink shadow-lg transition-colors hover:bg-[#ff7445]"
      >
        {open ? <X size={17} /> : <MessageCircle size={17} />}
        Let’s talk
      </button>
    </div>
  )
}

export default FloatingContact
