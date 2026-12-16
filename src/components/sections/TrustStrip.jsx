import { home } from '../../data/home'
import { site } from '../../data/site'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { FlowBackground } from '../animations/FlowBackground'
import { Container } from '../ui/Container'
import { Counter } from '../ui/Counter'

export function TrustStrip() {
  const reducedMotion = useReducedMotion()
  const logos = home.trust.labels.map((item) => (
    <li
      key={item.name}
      className={`flex shrink-0 items-center gap-3 px-6 font-display text-sm font-medium uppercase tracking-[0.14em] ${
        item.tone === 'teal' ? 'text-teal' : 'text-paper/80'
      }`}
    >
      <span className={`h-2 w-2 rounded-full ${item.tone === 'teal' ? 'bg-teal' : 'bg-accent'}`} />
      {item.name}
    </li>
  ))

  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-ink py-12 sm:py-16" aria-label="Clients and track record">
      <FlowBackground intensity="subtle" />
      <Container className="relative z-10 mb-10 flex items-center gap-4">
        <span className="eyebrow text-teal">{home.trust.eyebrow}</span>
        <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
      </Container>

      <div className="overflow-hidden border-y border-white/10 py-5">
        {reducedMotion ? (
          <ul className="flex flex-wrap justify-center gap-x-2 gap-y-4">{logos}</ul>
        ) : (
          <div className="flex w-max animate-marquee">
            <ul className="flex shrink-0">{logos}</ul>
            <ul className="flex shrink-0" aria-hidden="true">
              {logos}
            </ul>
          </div>
        )}
      </div>

      <Container className="relative z-10 mt-12">
        <dl className="grid grid-cols-2 border-t border-white/10 lg:grid-cols-4">
          {site.stats.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col-reverse border-b border-white/10 px-2 py-8 sm:px-6 lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <dt className="mt-3 text-[11px] uppercase tracking-[0.18em] text-paper/65">{stat.label}</dt>
              <dd>
                <Counter
                  value={stat.value}
                  display={stat.display}
                  suffix={stat.suffix}
                  duration={900}
                  className="block font-display text-4xl font-semibold tracking-display text-paper sm:text-5xl"
                />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}

export default TrustStrip
