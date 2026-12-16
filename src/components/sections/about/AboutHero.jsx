import { ArrowDownRight } from 'lucide-react'
import { about } from '../../../data/about'
import { FlowBackground } from '../../animations/FlowBackground'
import { Container } from '../../ui/Container'
import { Reveal } from '../../ui/Reveal'

export function AboutHero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-ink pb-24 pt-32 sm:pb-32 sm:pt-40">
      <FlowBackground intensity="subtle" />
      <div className="pointer-events-none absolute inset-0 opacity-50" aria-hidden="true">
        <div className="absolute left-1/4 top-0 h-full w-px bg-white/5" />
        <div className="absolute left-2/3 top-0 h-full w-px bg-white/5" />
        <div className="absolute bottom-1/4 left-0 h-px w-full bg-white/5" />
      </div>
      <span
        className="pointer-events-none absolute -right-6 top-28 font-display text-[22vw] font-bold leading-none tracking-display text-white/[0.025] sm:right-0"
        aria-hidden="true"
      >
        e2e
      </span>

      <Container className="relative z-10 grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
        <Reveal>
          <p className="eyebrow flex items-center gap-4 text-teal">
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            {about.hero.eyebrow}
          </p>
          <h1 className="mt-8 max-w-[17ch] text-[clamp(2.8rem,6vw,6rem)] font-semibold leading-[0.93] tracking-display">
            {about.hero.title}
          </h1>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="font-display text-xl leading-snug text-paper sm:text-2xl">{about.hero.headline}</p>
          <span className="mt-8 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            Scroll to meet the team
            <ArrowDownRight size={16} />
          </span>
        </Reveal>
      </Container>
    </section>
  )
}

export default AboutHero
