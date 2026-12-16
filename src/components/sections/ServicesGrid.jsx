import {
  ArrowUpRight,
  BarChart3,
  Code2,
  Compass,
  Layers,
  Mail,
  Megaphone,
  Palette,
  PenTool,
  Server,
  Smartphone,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { home } from '../../data/home'
import { services } from '../../data/services'
import { FlowBackground } from '../animations/FlowBackground'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const icons = {
  Palette,
  Smartphone,
  Server,
  Megaphone,
  Compass,
  BarChart3,
  Mail,
  PenTool,
  Code2,
  Layers,
}

export function ServicesGrid() {
  return (
    <section id="services" className="relative isolate overflow-hidden border-y border-white/10 bg-ink py-24 sm:py-32">
      <FlowBackground intensity="subtle" />
      <Container className="relative z-10">
        <SectionHeading
          index="02"
          eyebrow={home.services.eyebrow}
          title={home.services.title}
        >
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-paper/60">{home.services.body}</p>
        </SectionHeading>

        <ul className="mt-16 grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = icons[service.icon] ?? Layers
            return (
              <Reveal as="li" key={service.id} delay={(index % 4) * 0.06} className="relative bg-ink">
                <Link
                  to={service.href}
                  className="group relative flex min-h-[248px] flex-col justify-between p-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-10 hover:scale-[1.02] focus-visible:z-10 focus-visible:scale-[1.02] sm:p-7"
                >
                  <span className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display text-3xl font-medium tracking-display text-white/70">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <Icon
                      size={22}
                      strokeWidth={1.5}
                      className="text-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:scale-110 group-focus-visible:translate-x-1 group-focus-visible:scale-110"
                    />
                  </div>
                  <div>
                    <h3 className="max-w-[18ch] text-xl leading-tight sm:text-2xl">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-paper/55">{service.summary}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/65 opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100 group-focus-visible:translate-x-1 group-focus-visible:opacity-100">
                      View service
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}

export default ServicesGrid
