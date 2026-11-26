import { Code2, PenTool, Route, Search, ShieldCheck, TrendingUp } from 'lucide-react'
import { howWeWork } from '../../data/howWeWork'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const icons = { Search, Route, PenTool, Code2, ShieldCheck, TrendingUp }

export function Deliverables() {
  const { deliverables } = howWeWork

  return (
    <section className="bg-paper py-24 text-ink sm:py-32">
      <Container>
        <SectionHeading tone="light" eyebrow={deliverables.eyebrow} title={deliverables.title}>
          <p className="mt-6 max-w-2xl text-ink/60">{deliverables.body}</p>
        </SectionHeading>

        <ul className="mt-16 grid gap-px border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-3">
          {deliverables.items.map((item, index) => {
            const Icon = icons[item.icon] ?? TrendingUp
            return (
              <Reveal as="li" key={item.id} delay={(index % 3) * 0.06} className="bg-paper">
                <article className="flex min-h-[260px] flex-col justify-between p-7">
                  <div className="flex items-start justify-between">
                    <Icon size={24} strokeWidth={1.5} className="text-accent" />
                    <span className="font-display text-3xl text-ink/15">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-2xl tracking-tight">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/60">{item.body}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}

export default Deliverables
