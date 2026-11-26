import { Badge } from '../components/ui/Badge'
import { Container } from '../components/ui/Container'

export function PagePlaceholder({ title, index = '01' }) {
  return (
    <section className="relative flex min-h-[85vh] items-end overflow-hidden pb-16 pt-36 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute left-1/4 top-0 h-full w-px bg-white/5" />
        <div className="absolute left-2/3 top-0 h-full w-px bg-white/5" />
        <div className="absolute bottom-1/3 left-0 h-px w-full bg-white/5" />
      </div>
      <span className="pointer-events-none absolute -right-10 top-24 font-display text-[24vw] font-bold leading-none tracking-display text-white/[0.03] sm:right-0">
        {index}
      </span>
      <Container className="relative">
        <div className="mb-10 flex items-center gap-4">
          <Badge tone="accent">{index}</Badge>
          <span className="eyebrow text-paper/65">e2e Cyber Solutions</span>
        </div>
        <h1 className="max-w-[14ch] text-[clamp(3.5rem,12vw,11rem)] font-semibold leading-[0.82] tracking-display">
          {title}
        </h1>
        <div className="mt-16 flex items-center justify-between border-t border-white/10 pt-6 text-[11px] uppercase tracking-[0.2em] text-paper/65">
          <span>{title}</span>
          <span>Page scaffold</span>
        </div>
      </Container>
    </section>
  )
}

export default PagePlaceholder
