import { howWeWork } from '../../data/howWeWork'
import { site } from '../../data/site'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

export function ProcessCta() {
  const { cta } = howWeWork

  return (
    <section className="border-t border-white/10 bg-ink py-24 sm:py-32">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
        <div>
          <p className="eyebrow text-teal">{cta.eyebrow}</p>
          <h2 className="mt-6 max-w-[14ch] text-[clamp(2.6rem,6vw,6rem)] font-semibold leading-[0.94] tracking-display">
            {cta.title}
          </h2>
        </div>
        <div className="border-t border-white/10 pt-8">
          <p className="text-base leading-relaxed text-paper/60">{cta.body}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button to={cta.primary.to} size="lg">
              {cta.primary.label}
            </Button>
            <Button href={`mailto:${site.contact.email}`} variant="ghost" size="lg">
              {cta.secondary.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default ProcessCta
