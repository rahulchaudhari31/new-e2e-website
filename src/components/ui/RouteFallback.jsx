import { Container } from './Container'

export function RouteFallback() {
  return (
    <div className="bg-ink pb-24 pt-32 sm:pt-40" role="status" aria-live="polite">
      <span className="sr-only">Loading page</span>
      <Container>
        <div className="h-3 w-28 animate-pulse rounded-full bg-white/10" />
        <div className="mt-8 h-16 w-full max-w-3xl animate-pulse rounded-xl bg-white/10 sm:h-24" />
        <div className="mt-6 h-4 w-full max-w-xl animate-pulse rounded-full bg-white/10" />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <div key={item} className="aspect-[4/3] animate-pulse rounded-xl border border-white/5 bg-white/[0.04]" />
          ))}
        </div>
      </Container>
    </div>
  )
}

export default RouteFallback
