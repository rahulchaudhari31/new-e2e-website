import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { home } from '../../data/home'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { getGsap, loadGsap, scheduleScrollTriggerRefresh } from '../../lib/gsap'
import { imageSrcSet } from '../../lib/images'
import { FlowBackground } from '../animations/FlowBackground'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function FeaturedWork() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const mediaRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return undefined

    let cancelled = false

    loadGsap().then(({ gsap }) => {
      if (cancelled) return

      const media = gsap.matchMedia()

      media.add('(min-width: 1024px)', () => {
        const section = sectionRef.current
        const track = trackRef.current
        if (!section || !track) return undefined

        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 48)

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })

        scheduleScrollTriggerRefresh(200)

        return () => {
          tween.scrollTrigger?.kill()
          tween.kill()
          getGsap()?.set(track, { clearProps: 'transform' })
        }
      })

      mediaRef.current = media
    })

    return () => {
      cancelled = true
      mediaRef.current?.revert()
      mediaRef.current = null
    }
  }, [reducedMotion])

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative isolate overflow-hidden bg-paper py-24 text-ink sm:py-32 lg:flex lg:h-screen lg:min-h-[720px] lg:flex-col lg:justify-center lg:py-0"
    >
      <FlowBackground tone="light" intensity="subtle" />
      <Container className="relative z-10 lg:mb-12">
        <SectionHeading tone="light" index="04" eyebrow={home.work.eyebrow} title={home.work.title} />
      </Container>

      <div className="relative z-10 w-full overflow-x-auto pb-8 lg:overflow-visible lg:pb-0">
        <ul ref={trackRef} className="flex w-max snap-x snap-mandatory gap-6 px-5 lg:px-12">
          {home.work.projects.map((project) => (
            <li
              key={project.id}
              className="w-[82vw] max-w-[520px] shrink-0 snap-start sm:w-[460px] lg:w-[520px]"
            >
              <Link
                to={project.href}
                className="group block"
              >
                <div className="relative aspect-[4/3] overflow-hidden border border-ink/15">
                  <img
                    {...project.image}
                    srcSet={imageSrcSet(project.image)}
                    sizes="(min-width: 1024px) 520px, 82vw"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] group-focus-visible:scale-[1.06]"
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4 border-t border-ink/15 pt-5">
                  <div>
                    <span className="eyebrow text-accent-dark">{project.category}</span>
                    <h3 className="mt-2 max-w-[24ch] text-2xl leading-tight tracking-tight">
                      {project.title}
                    </h3>
                  </div>
                  <ArrowUpRight
                    size={20}
                    strokeWidth={1.5}
                    className="mt-1 shrink-0 text-ink/65 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-focus-visible:translate-x-1 group-focus-visible:-translate-y-1"
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default FeaturedWork
