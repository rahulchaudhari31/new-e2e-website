import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { home } from '../../data/home'
import { site } from '../../data/site'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { imageSrcSet } from '../../lib/images'
import { FlowBackground } from '../animations/FlowBackground'
import { KineticHeadline } from '../animations/KineticHeadline'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

const spring = { stiffness: 120, damping: 22, mass: 0.6 }

export function Hero() {
  const reducedMotion = useReducedMotion()
  const boundsRef = useRef(null)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const mainX = useSpring(useTransform(pointerX, (value) => value * 0.35), spring)
  const mainY = useSpring(useTransform(pointerY, (value) => value * 0.35), spring)
  const secondaryX = useSpring(useTransform(pointerX, (value) => value * -0.7), spring)
  const secondaryY = useSpring(useTransform(pointerY, (value) => value * -0.7), spring)
  const cardX = useSpring(useTransform(pointerX, (value) => value), spring)
  const cardY = useSpring(useTransform(pointerY, (value) => value), spring)

  const { analytics, code, lead } = home.hero.cards
  const chartPoints = analytics.points
    .map((point, index) => `${index * 18},${48 - point}`)
    .join(' ')

  const drift = reducedMotion ? undefined : { y: [0, -6, 0] }
  const driftTransition = { duration: 8, repeat: Infinity, ease: 'easeInOut' }

  const onPointerEnter = (event) => {
    if (reducedMotion) return
    boundsRef.current = event.currentTarget.getBoundingClientRect()
  }

  const onPointerMove = (event) => {
    const bounds = boundsRef.current
    if (!bounds) return
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 24)
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 24)
  }

  const onPointerLeave = () => {
    boundsRef.current = null
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <section className="relative overflow-hidden pb-20 pt-28 sm:pt-36 lg:pb-32 lg:pt-44">
      <FlowBackground />
      <Container className="relative z-10 grid gap-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-12">
        <div className="relative z-10">
          <p className="eyebrow flex items-center gap-4 text-teal">
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            {home.hero.eyebrow}
          </p>
          <h1
            aria-label={home.hero.headline}
            className="mt-8 max-w-[15ch] text-[clamp(3rem,6.6vw,6.6rem)] font-semibold leading-[0.92] tracking-display"
          >
            <KineticHeadline
              text={home.hero.headline}
              underlineWords={{ missing: 'teal', link: 'accent', business: 'teal', audience: 'accent' }}
            />
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-paper/65 sm:text-lg">
            {site.about.body}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button to={home.hero.primaryCta.to} size="lg">
              {home.hero.primaryCta.label}
            </Button>
            <Button to={home.hero.secondaryCta.to} variant="ghost" size="lg">
              {home.hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        <div
          className="relative mx-auto w-full max-w-[620px]"
          onPointerEnter={onPointerEnter}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
        >
          <motion.div
            className="relative aspect-[4/5] w-full"
            style={reducedMotion ? undefined : { x: mainX, y: mainY }}
          >
            <motion.div
              animate={drift}
              transition={driftTransition}
              className="absolute inset-x-0 top-0 h-[76%] overflow-hidden border border-white/15"
            >
              <img
                {...home.hero.image}
                srcSet={imageSrcSet(home.hero.image, [480, 900, 1200])}
                sizes="(max-width: 1023px) 90vw, 45vw"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-0 top-0 h-px w-16 bg-accent" aria-hidden="true" />
            </motion.div>

            <motion.div
              className="absolute bottom-0 right-0 h-[44%] w-[64%] overflow-hidden border-4 border-ink"
              style={reducedMotion ? undefined : { x: secondaryX, y: secondaryY }}
            >
              <img
                {...home.hero.secondaryImage}
                srcSet={imageSrcSet(home.hero.secondaryImage, [480, 800, 1200])}
                sizes="(max-width: 1023px) 60vw, 30vw"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </motion.div>

            <motion.div
              className="absolute right-[-2%] top-[9%] w-[190px] border border-white/15 bg-ink-soft p-4 sm:w-[210px]"
              style={reducedMotion ? undefined : { x: cardX, y: cardY }}
              aria-hidden="true"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="eyebrow text-[9px] text-paper/65">{analytics.label}</span>
                <span className="font-display text-lg font-semibold text-teal">{analytics.value}</span>
              </div>
              <svg viewBox="0 0 126 52" className="mt-3 h-12 w-full" role="presentation">
                <path d="M0 50H126" stroke="rgba(246,243,238,0.12)" strokeWidth="1" />
                <polyline
                  points={chartPoints}
                  fill="none"
                  stroke="#ff7a1a"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>

            <motion.div
              className="absolute bottom-[13%] left-[-3%] w-[210px] border border-white/15 bg-ink-soft p-4 sm:w-[240px]"
              style={reducedMotion ? undefined : { x: cardX, y: cardY }}
              aria-hidden="true"
            >
              <div className="mb-3 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span className="font-mono text-[10px] text-paper/65">{code.filename}</span>
              </div>
              {code.lines.map((line) => (
                <p key={line} className="truncate font-mono text-[10px] leading-5 text-paper/70">
                  {line}
                </p>
              ))}
            </motion.div>

            <motion.div
              className="absolute left-[8%] top-[43%] flex items-center gap-3 border border-white/15 bg-ink-soft px-4 py-3"
              style={reducedMotion ? undefined : { x: cardX, y: cardY }}
              aria-hidden="true"
            >
              <span className="h-2 w-2 rounded-full bg-teal" />
              <span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-paper">
                  {lead.label}
                </span>
                <span className="block text-[10px] text-paper/65">{lead.detail}</span>
              </span>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

export default Hero
