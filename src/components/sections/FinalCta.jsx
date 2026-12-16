import { home } from '../../data/home'
import { site } from '../../data/site'
import { FlowBackground } from '../animations/FlowBackground'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-ink py-28 sm:py-40">
      <FlowBackground intensity="subtle" />
      <Container className="relative z-10">
        <p className="eyebrow text-teal">{home.finalCta.eyebrow}</p>
        <h2 className="mt-8 max-w-[13ch] text-[clamp(3rem,8vw,8rem)] font-semibold leading-[0.9] tracking-display">
          {home.finalCta.title}
        </h2>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-paper/60 sm:text-lg">
          {home.finalCta.body}
        </p>
        <div className="mt-10">
          <Button href={`mailto:${site.contact.email}`} size="lg">
            {home.finalCta.button.label}
          </Button>
        </div>

        <div className="relative mt-20 h-px w-full overflow-hidden bg-white/10" aria-hidden="true">
          <span className="absolute inset-y-0 left-1/4 w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent to-transparent" />
        </div>
      </Container>
    </section>
  )
}

export default FinalCta
