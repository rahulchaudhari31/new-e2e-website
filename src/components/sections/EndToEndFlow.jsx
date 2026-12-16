import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { process } from '../../data/process'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { getGsap, loadGsap, scheduleScrollTriggerRefresh } from '../../lib/gsap'
import { useSmoothScroll } from '../animations/SmoothScrollProvider'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { StationDesign } from './flow/StationDesign'
import { StationDevelop } from './flow/StationDevelop'
import { StationDiscover } from './flow/StationDiscover'
import { StationGrow } from './flow/StationGrow'
import { StationStrategy } from './flow/StationStrategy'
import { StationTestLaunch } from './flow/StationTestLaunch'
import { StorefrontScene } from './flow/StorefrontScene'
import { palette } from './flow/palette'

const illustrations = {
  discover: StationDiscover,
  strategy: StationStrategy,
  design: StationDesign,
  develop: StationDevelop,
  testLaunch: StationTestLaunch,
  grow: StationGrow,
}

const STATION_X = [140, 290, 440, 590, 740, 890]
const BELT_Y = 248
const START_X = 70
const END_X = 990
const clamp = (value) => Math.min(1, Math.max(0, Number(value) || 0))

function StationArt({ id, active }) {
  const Component = illustrations[id] ?? StationDiscover
  return <Component active={active} />
}

export function EndToEndFlow({ mode = 'full' }) {
  const reducedMotion = useReducedMotion()
  const lenis = useSmoothScroll()
  const isCompact = mode === 'compact'
  const stations = process.flow.stations
  const heading = isCompact ? process.flow.compact : process.flow

  const uid = useId().replace(/:/g, '')
  const patternId = `belt-${uid}`
  const glowId = `glow-${uid}`

  const sectionRef = useRef(null)
  const patternRef = useRef(null)
  const itemRef = useRef(null)
  const eggRef = useRef(null)
  const productRef = useRef(null)
  const progressRef = useRef(null)
  const liveRef = useRef(null)
  const customerRefs = useRef([])
  const stationRefs = useRef([])
  const bulbRefs = useRef([])
  const gearRefs = useRef([])
  const triggerRef = useRef(null)
  const contextRef = useRef(null)
  const timelineRef = useRef(null)
  const stripeTweenRef = useRef(null)
  const gearTweenRef = useRef(null)
  const mediaRef = useRef(null)
  const activeRef = useRef(0)
  const [active, setActive] = useState(0)

  const activateGear = useCallback(
    (index) => {
      const gsap = getGsap()
      if (!gsap) return

      gearTweenRef.current?.kill()
      gearRefs.current.forEach((gear, gearIndex) => {
        if (!gear) return
        gsap.set(gear, {
          rotation: 0,
          transformOrigin: '50% 50%',
          opacity: gearIndex === index ? 1 : 0.2,
        })
      })
      if (!reducedMotion && gearRefs.current[index]) {
        gearTweenRef.current = gsap.to(gearRefs.current[index], {
          rotation: 360,
          duration: 2.4,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        })
      }
    },
    [reducedMotion],
  )

  const renderProgress = useCallback(
    (value) => {
      const gsap = getGsap()
      if (!gsap) return

      const progress = clamp(value)

      if (itemRef.current) {
        gsap.set(itemRef.current, {
          x: START_X + (END_X - START_X) * progress,
          y: BELT_Y + Math.sin(progress * Math.PI * 8) * 2,
        })
      }

      if (eggRef.current) {
        gsap.set(eggRef.current, { opacity: 1 - clamp((progress - 0.3) / 0.12) })
      }

      if (productRef.current) {
        const productOpacity = clamp((progress - 0.32) / 0.14)
        gsap.set(productRef.current, {
          opacity: productOpacity,
          scale: 0.9 + productOpacity * 0.1,
          transformOrigin: '50% 50%',
        })
      }

      if (progressRef.current) {
        gsap.set(progressRef.current, { scaleX: progress })
      }

      const nextActive = Math.min(stations.length - 1, Math.floor(progress * stations.length))
      if (nextActive !== activeRef.current) {
        activeRef.current = nextActive
        setActive(nextActive)
        activateGear(nextActive)
      }

      stationRefs.current.forEach((node, index) => {
        if (node) gsap.set(node, { opacity: index === nextActive ? 1 : 0.42 })
      })

      bulbRefs.current.forEach((node, index) => {
        if (node) gsap.set(node, { opacity: index <= nextActive ? 1 : 0.22 })
      })

      if (liveRef.current) {
        const flicker = progress > 0.88 && Math.floor(progress * 160) % 3 === 0 ? 0.45 : 1
        gsap.set(liveRef.current, { opacity: progress > 0.88 ? flicker : 0.25 })
      }

      customerRefs.current.forEach((node, index) => {
        if (!node) return
        const amount = clamp((progress - (0.86 + index * 0.025)) / 0.09)
        gsap.set(node, {
          x: -32 + 32 * amount,
          opacity: 0.2 + 0.8 * amount,
        })
      })
    },
    [activateGear, stations.length],
  )

  useEffect(() => {
    let cancelled = false

    loadGsap().then(({ gsap }) => {
      if (cancelled) return

      if (reducedMotion) {
        renderProgress(1)
        return
      }

      contextRef.current = gsap.context(() => {
        if (isCompact) {
          const state = { progress: 0 }
          timelineRef.current = gsap.to(state, {
            progress: 1,
            duration: 12,
            repeat: -1,
            ease: 'none',
            onUpdate: () => renderProgress(state.progress),
          })
        } else {
          const media = gsap.matchMedia()
          media.add('(min-width: 1024px)', () => {
            const state = { progress: 0 }
            const tween = gsap.to(state, {
              progress: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: '+=2600',
                pin: sectionRef.current,
                scrub: 0.6,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  if (stripeTweenRef.current) {
                    stripeTweenRef.current.timeScale(
                      gsap.utils.clamp(0.2, 3, 1 + Math.abs(self.getVelocity()) / 1400),
                    )
                  }
                },
              },
              onUpdate: () => renderProgress(state.progress),
            })
            triggerRef.current = tween.scrollTrigger
            return () => {
              tween.scrollTrigger?.kill()
              tween.kill()
              triggerRef.current = null
            }
          })
          mediaRef.current = media
        }

        stripeTweenRef.current = gsap.to(patternRef.current, {
          attr: { x: 24 },
          duration: 0.9,
          repeat: -1,
          ease: 'none',
        })
        activateGear(0)
        renderProgress(0)
        scheduleScrollTriggerRefresh(200)
      }, sectionRef)
    })

    return () => {
      cancelled = true
      mediaRef.current?.revert()
      contextRef.current?.revert()
      stripeTweenRef.current?.kill()
      gearTweenRef.current?.kill()
      timelineRef.current?.kill()
      mediaRef.current = null
      contextRef.current = null
      triggerRef.current = null
    }
  }, [activateGear, isCompact, reducedMotion, renderProgress])

  const goToStep = (index) => {
    const targetProgress = (index / (stations.length - 1)) * 0.98

    if (isCompact) {
      timelineRef.current?.progress(targetProgress)
      renderProgress(targetProgress)
      return
    }

    if (triggerRef.current) {
      const trigger = triggerRef.current
      const target = trigger.start + (trigger.end - trigger.start) * targetProgress
      if (lenis) lenis.scrollTo(target, { duration: 0.8 })
      else window.scrollTo({ top: target, behavior: 'smooth' })
      return
    }

    const element = document.getElementById(`flow-step-${index}`)
    if (!element) return
    if (lenis) lenis.scrollTo(element, { offset: -100, duration: 0.8 })
    else element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const currentStation = stations[active] ?? stations[0]
  const isPinned = !isCompact && !reducedMotion
  const showMobileTimeline = !isCompact && !reducedMotion

  const a11yList = (
    <ol className="sr-only">
      {stations.map((station) => (
        <li key={station.id}>
          {station.title}. {station.description} {station.transform}
        </li>
      ))}
    </ol>
  )

  if (reducedMotion) {
    return (
      <section className="border-y border-white/10 bg-ink py-24 sm:py-32">
        <Container>
          <SectionHeading as={isCompact ? 'h2' : 'h1'} eyebrow={heading.eyebrow} title={heading.title} />
          {a11yList}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {stations.map((station) => (
              <article key={station.id} className="border border-white/10 bg-ink-soft/40 p-5">
                <svg viewBox="-60 -60 120 120" className="h-20 w-20" aria-hidden="true">
                  <StationArt id={station.illustration} active />
                </svg>
                <p className="eyebrow mt-6 text-accent">{station.number}</p>
                <h3 className="mt-2 text-xl tracking-tight">{station.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/60">{station.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 border-t border-white/10 pt-8">
            <svg viewBox="-140 -90 280 230" className="mx-auto h-56 w-full max-w-md" aria-hidden="true">
              <StorefrontScene customerRefs={customerRefs} label={process.flow.store.label} liveRef={liveRef} />
            </svg>
            <p className="mt-4 text-center text-xs uppercase tracking-[0.18em] text-teal">
              {process.flow.store.caption}
            </p>
          </div>
          {isCompact && (
            <div className="mt-10">
              <Button to={process.flow.compact.link.to} variant="ghost">
                {process.flow.compact.link.label}
              </Button>
            </div>
          )}
        </Container>
      </section>
    )
  }

  return (
    <section
      ref={sectionRef}
      className={
        isCompact
          ? 'border-y border-ink/10 bg-paper py-24 text-ink sm:py-32'
          : isPinned
            ? 'flex h-screen min-h-[760px] flex-col justify-center overflow-hidden border-y border-white/10 bg-ink py-0'
            : 'border-y border-white/10 bg-ink py-24 sm:py-32'
      }
    >
      <Container className={isPinned ? 'shrink-0' : ''}>
        <SectionHeading
          as={isCompact ? 'h2' : 'h1'}
          eyebrow={heading.eyebrow}
          title={heading.title}
          tone={isCompact ? 'light' : 'dark'}
        >
          {heading.summary && (
            <p className={`mt-6 max-w-3xl ${isCompact ? 'text-ink/65' : 'text-paper/60'}`}>
              {heading.summary}
            </p>
          )}
        </SectionHeading>
        {a11yList}
      </Container>

      <div className={isPinned ? 'min-h-0 flex-1' : ''}>
        <Container className={`grid items-center gap-8 ${isCompact ? '' : 'lg:grid-cols-[minmax(0,1fr)_280px]'}`}>
          <div className={`min-w-0 border ${isCompact ? 'border-ink/15 bg-ink' : 'border-white/10 bg-ink-soft/30'} p-2 sm:p-4`}>
            <div className="w-full overflow-x-auto">
              <svg
                viewBox="0 0 1200 350"
                className="h-auto w-full min-w-[760px]"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    ref={patternRef}
                    id={patternId}
                    width="24"
                    height="24"
                    patternUnits="userSpaceOnUse"
                    patternTransform="skewX(-18)"
                  >
                    <path d="M0 0v24" stroke={palette.paper} strokeOpacity="0.18" strokeWidth="2" />
                  </pattern>
                  <radialGradient id={glowId}>
                    <stop offset="0%" stopColor={palette.accent} stopOpacity="0.5" />
                    <stop offset="100%" stopColor={palette.accent} stopOpacity="0" />
                  </radialGradient>
                </defs>

                <rect x="60" y="232" width="900" height="34" rx="4" fill={palette.ink} stroke={palette.line} />
                <rect x="60" y="232" width="900" height="34" rx="4" fill={`url(#${patternId})`} />
                <path d="M60 232h900M60 266h900" stroke={palette.paper} strokeOpacity="0.28" strokeWidth="1" />

                {stations.map((station, index) => (
                  <g key={station.id}>
                    <g ref={(node) => { bulbRefs.current[index] = node }} opacity={index === 0 ? 1 : 0.22}>
                      <path d={`M${STATION_X[index]} 66v18`} stroke={palette.line} strokeWidth="2" />
                      <circle cx={STATION_X[index]} cy="54" r="7" fill={index === 0 ? palette.accent : palette.paper} />
                      <circle cx={STATION_X[index]} cy="54" r="13" fill="none" stroke={palette.line} strokeWidth="1" />
                    </g>
                    <g transform={`translate(${STATION_X[index]} 128)`}>
                      <g ref={(node) => { stationRefs.current[index] = node }} opacity={index === 0 ? 1 : 0.42}>
                        <StationArt id={station.illustration} active={index === active} />
                      </g>
                    </g>
                    <g transform={`translate(${STATION_X[index]} 288)`}>
                      <g ref={(node) => { gearRefs.current[index] = node }} opacity="0.2">
                        <circle r="11" fill="none" stroke={palette.teal} strokeWidth="2" />
                        <circle r="3" fill={palette.teal} />
                        <path d="M0-11v-4M0 11v4M-11 0h-4M11 0h4" stroke={palette.teal} strokeWidth="2" />
                      </g>
                    </g>
                  </g>
                ))}

                <g ref={itemRef} transform={`translate(${START_X} ${BELT_Y})`}>
                  <g ref={eggRef}>
                    <circle r="42" fill={`url(#${glowId})`} />
                    <path
                      d="M0-22c14 0 24 14 24 29 0 15-11 25-24 25S-24 22-24 7c0-15 10-29 24-29Z"
                      fill={palette.paper}
                      stroke={palette.accent}
                      strokeWidth="2"
                    />
                    <path d="M-9-6c3-6 8-9 13-9" stroke={palette.teal} strokeWidth="2" strokeLinecap="round" />
                  </g>
                  <g ref={productRef} opacity="0">
                    <rect x="-24" y="-18" width="48" height="34" rx="5" fill={palette.paper} stroke={palette.teal} strokeWidth="2" />
                    <path d="M-17-8h20M-17 0h28M-17 8h14" stroke={palette.ink} strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
                    <rect x="13" y="-12" width="12" height="24" rx="3" fill={palette.accent} />
                  </g>
                </g>

                <g transform="translate(1060 128)">
                  <StorefrontScene
                    liveRef={liveRef}
                    customerRefs={customerRefs}
                    label={process.flow.store.label}
                  />
                </g>
              </svg>
            </div>
          </div>

          <aside
            aria-hidden="true"
            className={`border-t pt-6 ${isCompact ? 'border-ink/15' : 'border-white/10 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0'}`}
          >
            <div className="min-h-[210px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentStation.id}
                  initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reducedMotion ? 0 : -8 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="eyebrow !text-accent-dark lg:!text-accent">
                    Station {currentStation.number}
                  </p>
                  <h3 className="mt-3 text-3xl tracking-tight !text-ink lg:!text-paper">
                    {currentStation.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed !text-ink/65 lg:!text-paper/65">
                    {currentStation.description}
                  </p>
                  <p className="mt-4 text-xs leading-relaxed !text-ink/65 lg:!text-paper/65">
                    {currentStation.transform}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </aside>
        </Container>
      </div>

      <Container className={isPinned ? 'shrink-0 pb-8 pt-4' : 'mt-10'}>
        <div
          className={`relative h-px w-full overflow-hidden ${isCompact ? 'bg-ink/15' : 'bg-white/10'}`}
          role="progressbar"
          aria-label="Process progress"
          aria-valuemin={0}
          aria-valuemax={stations.length - 1}
          aria-valuenow={active}
          aria-valuetext={currentStation.title}
        >
          <span
            ref={progressRef}
            className="absolute inset-y-0 left-0 w-full origin-left bg-accent"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {stations.map((station, index) => (
            <button
              key={station.id}
              type="button"
              onClick={() => goToStep(index)}
              aria-current={index === active ? 'step' : undefined}
              className={`flex items-center gap-2 border px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ${
                index === active
                  ? isCompact
                    ? 'border-accent text-accent-dark'
                    : 'border-accent text-accent'
                  : isCompact
                    ? 'border-ink/15 text-ink/65 hover:border-accent hover:text-accent'
                    : 'border-white/15 text-paper/65 hover:border-teal hover:text-teal'
              }`}
            >
              <span>{station.number}</span>
              <span className="hidden sm:inline">{station.title}</span>
            </button>
          ))}
          {isCompact && (
            <div className="ml-auto">
              <Button to={process.flow.compact.link.to} variant="light" size="sm">
                {process.flow.compact.link.label}
              </Button>
            </div>
          )}
        </div>
      </Container>

      {showMobileTimeline && (
        <Container className="lg:hidden">
          <div className="mt-16 border-t border-white/10 pt-10">
            <ol className="relative border-l border-white/15 pl-8">
              {stations.map((station, index) => (
                <li key={station.id} id={`flow-step-${index}`} className="relative pb-12 last:pb-0">
                  <span className="absolute -left-[41px] top-0 grid h-5 w-5 place-items-center border border-accent bg-ink text-[9px] text-accent">
                    {index + 1}
                  </span>
                  <Reveal>
                    <article className="border border-white/10 bg-ink-soft/40 p-5">
                      <svg viewBox="-60 -60 120 120" className="h-20 w-20" aria-hidden="true">
                        <StationArt id={station.illustration} active />
                      </svg>
                      <p className="eyebrow mt-5 text-accent">{station.number}</p>
                      <h3 className="mt-2 text-2xl tracking-tight">{station.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-paper/60">{station.description}</p>
                      <p className="mt-3 text-xs leading-relaxed text-paper/65">{station.transform}</p>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>
            <Reveal className="mt-12 border-t border-white/10 pt-10">
              <svg viewBox="-140 -90 280 230" className="mx-auto h-56 w-full max-w-md" aria-hidden="true">
                <StorefrontScene customerRefs={customerRefs} label={process.flow.store.label} liveRef={liveRef} />
              </svg>
              <p className="mt-4 text-center text-xs uppercase tracking-[0.18em] text-teal">
                {process.flow.store.caption}
              </p>
            </Reveal>
          </div>
        </Container>
      )}
    </section>
  )
}

export default EndToEndFlow
