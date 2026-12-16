import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getRelatedServices } from '../../data/services'
import { site } from '../../data/site'
import { imageSrcSet } from '../../lib/images'
import { breadcrumbSchema, serviceSchema } from '../../data/structuredData'
import { FlowBackground } from '../animations/FlowBackground'
import { Seo } from '../seo/Seo'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function ServicePageLayout({ page, children, afterInteractive }) {
  const related = getRelatedServices(page.related)
  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services' },
    ...(page.path === '/services' ? [] : [{ label: page.title }]),
  ]

  return (
    <>
      <Seo
        title={page.seo.title}
        description={page.seo.description}
        path={page.path}
        image={page.image.src}
        imageAlt={page.image.alt}
        jsonLd={[serviceSchema(page), breadcrumbSchema(breadcrumbs)]}
      />

      <section className="relative overflow-hidden border-b border-white/10 bg-ink pb-20 pt-28 sm:pb-28 sm:pt-36">
        <FlowBackground intensity="subtle" />
        <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden="true">
          <div className="absolute left-1/4 top-0 h-full w-px bg-white/5" />
          <div className="absolute left-2/3 top-0 h-full w-px bg-white/5" />
          <div className="absolute bottom-1/3 left-0 h-px w-full bg-white/5" />
        </div>

        <Container className="relative z-10">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-paper/65">
              <li>
                <Link to="/" className="transition-colors hover:text-accent">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={12} />
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-accent">
                  Services
                </Link>
              </li>
              {page.path !== '/services' && (
                <>
                  <li aria-hidden="true">
                    <ChevronRight size={12} />
                  </li>
                  <li aria-current="page" className="text-paper/70">
                    {page.title}
                  </li>
                </>
              )}
            </ol>
          </nav>

          <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="font-display text-3xl tracking-display text-accent">{page.index}</span>
                <span className="h-px w-10 bg-accent" aria-hidden="true" />
                <p className="eyebrow text-teal">{page.eyebrow}</p>
              </div>
              <h1 className="mt-7 max-w-[15ch] text-[clamp(2.8rem,6vw,5.75rem)] font-semibold leading-[0.93] tracking-display">
                {page.title}
              </h1>
              <p className="mt-7 max-w-2xl font-display text-xl leading-snug text-paper sm:text-2xl">
                {page.tagline}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-paper/60">{page.intro}</p>
            </Reveal>

            <Reveal delay={0.08}>
              <figure className="relative overflow-hidden border border-white/10 bg-ink-soft/40">
                <img
                  src={page.image.src}
                  srcSet={imageSrcSet(page.image)}
                  sizes="(max-width: 1023px) 90vw, 45vw"
                  alt={page.image.alt}
                  width={page.image.width}
                  height={page.image.height}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover opacity-80"
                />
                <figcaption className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/65">
                  <span>{site.name}</span>
                  <span className="text-teal">{page.eyebrow}</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-b border-white/10 bg-paper py-20 text-ink sm:py-28">
        <Container>
          <SectionHeading tone="light" index={page.index} eyebrow="The detail" title={page.detailTitle}>
            <div className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-ink/60">
              {page.detailCopy.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </SectionHeading>

          <div className="mt-16">{children}</div>
        </Container>
      </section>

      {afterInteractive}

      <section className="border-b border-white/10 bg-ink py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow={page.why.eyebrow} title={page.why.title}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-paper/60">{page.why.body}</p>
          </SectionHeading>

          <ul className="mt-14 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-3">
            {page.why.items.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 0.06} className="bg-ink p-7">
                <span className="font-display text-3xl tracking-display text-accent">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-10 text-2xl tracking-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/55">{item.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-b border-white/10 bg-paper py-20 text-ink sm:py-28">
        <Container>
          <SectionHeading tone="light" eyebrow="Keep exploring" title="Related services." />

          <ul className="mt-14 grid gap-4 md:grid-cols-3">
            {related.map((service, index) => (
              <Reveal as="li" key={service.id} delay={index * 0.06}>
                <Link
                  to={service.href}
                  className="group flex min-h-[220px] flex-col justify-between border border-ink/15 p-7 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-accent"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display text-3xl text-ink/20">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-accent transition-transform duration-500 group-hover:scale-150" />
                  </div>
                  <div>
                    <h3 className="max-w-[18ch] text-2xl leading-tight">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/60">{service.summary}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/65 transition-colors group-hover:text-accent">
                      View service
                      <ChevronRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-ink py-24 sm:py-32">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
          <div>
            <p className="eyebrow text-teal">Next step</p>
            <h2 className="mt-6 max-w-[13ch] text-[clamp(2.6rem,6vw,5.75rem)] font-semibold leading-[0.94] tracking-display">
              {site.contact.ctaTitle}
            </h2>
          </div>
          <div className="border-t border-white/10 pt-8">
            <p className="max-w-xl text-base leading-relaxed text-paper/60">{site.contact.ctaBody}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to={site.contact.href} size="lg">
                {site.contact.label}
              </Button>
              <Button href={`mailto:${site.contact.email}`} variant="ghost" size="lg">
                Email the team
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}

export default ServicePageLayout
