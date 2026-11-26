import { motion } from 'framer-motion'
import { ArrowLeft, RotateCcw } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Seo } from '../components/seo/Seo'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'

export function NotFound() {
  const reducedMotion = useReducedMotion()

  return (
    <>
      <Seo
        title="Page off the line"
        description="That page fell off the conveyor belt. Head back home or get in touch with e2e Cyber Solutions."
        path="/404"
        noindex
      />

      <section className="relative flex min-h-[85vh] items-center overflow-hidden py-28 sm:py-36">
        <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden="true">
          <div className="absolute left-1/3 top-0 h-full w-px bg-white/5" />
          <div className="absolute bottom-1/3 left-0 h-px w-full bg-white/5" />
        </div>

        <Container className="relative grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
          <div>
            <p className="eyebrow text-accent">Error 404</p>
            <h1 className="mt-6 max-w-[14ch] text-[clamp(2.75rem,6vw,4.5rem)] font-semibold leading-[0.95] tracking-display">
              This egg fell off the line.
            </h1>
            <p
              aria-hidden="true"
              className="mt-8 font-display text-[clamp(4rem,12vw,9rem)] font-semibold leading-[0.75] tracking-display text-accent"
            >
              404
            </p>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-paper/60">
              The page you were looking for has gone off-piste. Let’s get you back on the conveyor before
              anyone notices.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button to="/" size="lg">
                <span className="inline-flex items-center gap-2">
                  <ArrowLeft size={16} />
                  Back to home
                </span>
              </Button>
              <Button to="/contact" variant="ghost" size="lg">
                <span className="inline-flex items-center gap-2">
                  <RotateCcw size={16} />
                  Start again
                </span>
              </Button>
            </div>
          </div>

          <motion.svg
            viewBox="0 0 600 360"
            role="img"
            aria-label="A cartoon egg falling off a conveyor belt"
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xl"
          >
            <path d="M40 238H560" stroke="rgba(246,243,238,0.18)" strokeWidth="1" />
            <rect x="40" y="248" width="520" height="18" fill="#151C31" stroke="rgba(246,243,238,0.18)" />
            {[80, 180, 280, 380, 480].map((x) => (
              <motion.circle
                key={x}
                cx={x}
                cy="278"
                r="16"
                fill="#0B1020"
                stroke="#19C3A6"
                strokeWidth="2"
                animate={reducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: `${x}px 278px` }}
              />
            ))}
            <path d="M96 278h368" stroke="rgba(246,243,238,0.1)" strokeWidth="1" strokeDasharray="6 8" />

            <motion.g
              animate={reducedMotion ? undefined : { y: [0, -34, 0], rotate: [0, -18, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
              style={{ transformOrigin: '440px 168px' }}
            >
              <ellipse cx="440" cy="168" rx="48" ry="62" fill="#F6F3EE" />
              <path d="M412 142c8-12 22-20 37-21" stroke="#FF5A1F" strokeWidth="6" strokeLinecap="round" fill="none" />
              <circle cx="422" cy="172" r="4" fill="#0B1020" />
              <circle cx="458" cy="172" r="4" fill="#0B1020" />
              <path d="M424 196q16 12 32 0" stroke="#0B1020" strokeWidth="3" fill="none" strokeLinecap="round" />
            </motion.g>

            <path d="M492 120l18-18M500 148h26M486 176l22 8" stroke="#FF5A1F" strokeWidth="3" strokeLinecap="round" />
            <text x="40" y="72" fill="rgba(246,243,238,0.45)" fontFamily="Space Grotesk" fontSize="14" letterSpacing="4">
              QUALITY CONTROL
            </text>
          </motion.svg>
        </Container>
      </section>
    </>
  )
}

export default NotFound
