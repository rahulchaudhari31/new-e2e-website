import { about } from '../../../data/about'
import { site } from '../../../data/site'
import { Counter } from '../../ui/Counter'
import { Container } from '../../ui/Container'
import { Reveal } from '../../ui/Reveal'
import { SectionHeading } from '../../ui/SectionHeading'

export function StatsAndValues() {
  return (
    <>
      <section className="border-y border-ink/10 bg-paper py-20 text-ink sm:py-28">
        <Container>
          <SectionHeading tone="light" eyebrow={about.stats.eyebrow} title={about.stats.title} />

          <ul className="mt-14 grid gap-px border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
            {site.stats.map((stat, index) => (
              <Reveal as="li" key={stat.id} delay={(index % 4) * 0.05} className="bg-paper p-7">
                <Counter
                  value={stat.value}
                  display={stat.display}
                  suffix={stat.suffix}
                  className="block font-display text-5xl tracking-display text-accent sm:text-6xl"
                />
                <p className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-ink/65">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-ink py-24 sm:py-32">
        <Container>
          <SectionHeading eyebrow={about.values.eyebrow} title={about.values.title} />

          <ul className="mt-16 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
            {about.values.items.map((value, index) => (
              <Reveal as="li" key={value.title} delay={(index % 2) * 0.06} className="bg-ink p-8">
                <span className="font-display text-3xl text-accent">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-8 text-2xl tracking-tight sm:text-3xl">{value.title}</h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/60">{value.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}

export default StatsAndValues
