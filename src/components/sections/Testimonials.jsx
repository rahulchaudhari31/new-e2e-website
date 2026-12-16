import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { home } from '../../data/home'
import { testimonials } from '../../data/testimonials'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { FlowBackground } from '../animations/FlowBackground'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

const variants = {
  enter: (direction) => ({ opacity: 0, x: direction > 0 ? 48 : -48 }),
  center: { opacity: 1, x: 0 },
  exit: (direction) => ({ opacity: 0, x: direction > 0 ? -48 : 48 }),
}

export function Testimonials() {
  const reducedMotion = useReducedMotion()
  const [[active, direction], setActive] = useState([0, 0])
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const paused = hovered || focused
  const total = testimonials.length

  const goTo = useCallback(
    (step) => {
      setActive(([current]) => [(current + step + total) % total, step])
    },
    [total],
  )

  useEffect(() => {
    if (reducedMotion || paused || total < 2) return undefined
    const timer = window.setInterval(() => goTo(1), 6000)
    return () => window.clearInterval(timer)
  }, [reducedMotion, paused, total, goTo])

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goTo(1)
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goTo(-1)
    }
  }

  const onDragEnd = (_, info) => {
    if (info.offset.x < -60 || info.velocity.x < -400) goTo(1)
    else if (info.offset.x > 60 || info.velocity.x > 400) goTo(-1)
  }

  const current = testimonials[active]

  return (
    <section id="testimonials" className="relative isolate overflow-hidden border-y border-white/10 bg-ink py-24 sm:py-32">
      <FlowBackground intensity="subtle" />
      <Container className="relative z-10">
        <SectionHeading
          index="05"
          eyebrow={home.testimonials.eyebrow}
          title={home.testimonials.title}
        />

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={home.testimonials.title}
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
          }}
          className="mt-16 border-t border-white/10"
        >
          <div className="relative min-h-[320px] overflow-hidden sm:min-h-[280px]">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.figure
                key={current.id}
                custom={direction}
                variants={reducedMotion ? undefined : variants}
                initial={reducedMotion ? false : 'enter'}
                animate={reducedMotion ? false : 'center'}
                exit={reducedMotion ? undefined : 'exit'}
                transition={{ duration: reducedMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
                drag={reducedMotion ? false : 'x'}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.16}
                onDragEnd={onDragEnd}
                aria-live="polite"
                className="flex h-full min-h-[320px] cursor-grab flex-col justify-between py-10 active:cursor-grabbing sm:min-h-[280px]"
              >
                <span aria-hidden="true" className="font-display text-7xl leading-none text-accent">
                  “
                </span>
                <blockquote className="mt-6 max-w-4xl font-display text-2xl leading-snug tracking-tight text-paper sm:text-4xl">
                  {current.quote}
                </blockquote>
                <figcaption className="mt-10 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.18em] text-teal">
                  <span className="h-px w-8 bg-teal" aria-hidden="true" />
                  {current.name}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-6">
            <div className="flex gap-1">
              {testimonials.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive([index, index > active ? 1 : -1])}
                  aria-label={`Go to testimonial ${index + 1}`}
                  aria-current={index === active ? 'true' : undefined}
                  className="grid h-11 w-11 place-items-center"
                >
                  <span
                    className={`block h-2 w-8 transition-colors duration-300 ${
                      index === active ? 'bg-accent' : 'bg-white/20 hover:bg-white/40'
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => goTo(-1)}
                aria-label="Previous testimonial"
                className="grid h-11 w-11 place-items-center border border-white/20 text-paper transition-colors hover:border-accent hover:text-accent"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => goTo(1)}
                aria-label="Next testimonial"
                className="grid h-11 w-11 place-items-center border border-white/20 text-paper transition-colors hover:border-accent hover:text-accent"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Testimonials
