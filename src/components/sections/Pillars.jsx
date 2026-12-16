import { home } from '../../data/home'
import { process } from '../../data/process'
import { FlowBackground } from '../animations/FlowBackground'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'

export function Pillars() {
  return (
    <section className="relative isolate overflow-hidden border-t border-white/10 bg-ink py-24 sm:py-32">
      <FlowBackground intensity="subtle" />
      <Container className="relative z-10 grid gap-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow text-teal">{home.pillars.eyebrow}</p>
          <h2 className="mt-6 max-w-[13ch] text-[clamp(2.4rem,4.2vw,4.5rem)] font-semibold leading-[0.98]">
            {home.pillars.title}
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-paper/55">{home.pillars.body}</p>
        </div>

        <div>
          {process.pillars.map((pillar) => (
            <Reveal
              as="article"
              key={pillar.number}
              className="relative min-h-[300px] border-t border-white/10 py-10 sm:min-h-[360px] sm:py-12"
            >
              <span
                className={`absolute left-0 top-0 h-px w-16 ${pillar.accent === 'teal' ? 'bg-teal' : 'bg-accent'}`}
                aria-hidden="true"
              />
              <span className="block font-display text-6xl font-medium leading-none tracking-display text-white/70 sm:text-7xl">
                {pillar.number}
              </span>
              <h3 className="mt-10 max-w-[18ch] text-3xl leading-tight sm:text-4xl">{pillar.title}</h3>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-paper/60">{pillar.body}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Pillars
