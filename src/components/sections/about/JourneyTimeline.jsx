import { motion } from 'framer-motion'
import { about } from '../../../data/about'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { Container } from '../../ui/Container'
import { Reveal } from '../../ui/Reveal'
import { SectionHeading } from '../../ui/SectionHeading'

export function JourneyTimeline() {
  const reducedMotion = useReducedMotion()

  return (
    <section className="border-b border-white/10 bg-ink py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={about.journey.eyebrow} title={about.journey.title} />

        <div className="relative mt-16 pl-10 sm:pl-14">
          <div className="absolute bottom-3 left-[5px] top-3 w-px bg-white/10" aria-hidden="true">
            <motion.div
              className="h-full w-px origin-top bg-accent"
              initial={{ scaleY: reducedMotion ? 1 : 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: reducedMotion ? 0 : 1.2, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <ol className="grid gap-12">
            {about.journey.items.map((item, index) => (
              <Reveal as="li" key={`${item.year}-${item.title}`} delay={(index % 2) * 0.05} className="relative">
                <span
                  className="absolute -left-10 top-2 h-3 w-3 rounded-full border-2 border-accent bg-ink sm:-left-14"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2">
                  <span className="font-display text-3xl tracking-display text-accent sm:text-4xl">
                    {item.year}
                  </span>
                  <h3 className="text-2xl tracking-tight sm:text-3xl">{item.title}</h3>
                </div>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper/60">{item.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}

export default JourneyTimeline
