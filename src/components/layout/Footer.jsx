import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { navigation } from '../../data/navigation'
import { site } from '../../data/site'
import { NewsletterForm } from '../sections/contact/NewsletterForm'
import { Container } from '../ui/Container'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink pb-8 pt-16 sm:pt-24">
      <Container>
        <div className="grid gap-14 border-b border-white/10 pb-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.1fr)]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center border border-white/25 font-display text-sm font-bold text-paper">
                e2e
              </span>
              <span className="font-display text-lg font-semibold tracking-tight">{site.name}</span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/55">{site.tagline}</p>
            <p className="mt-4 text-xs uppercase tracking-[0.18em] text-paper/65">{site.location}</p>
          </div>

          <div>
            <h2 className="eyebrow text-teal">Sitemap</h2>
            <ul className="mt-6 space-y-3">
              {navigation.footer.explore.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sm text-paper/65 transition-colors hover:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-teal">Services</h2>
            <ul className="mt-6 space-y-3">
              {navigation.footer.services.map((item) => (
                <li key={`${item.label}-${item.to}`}>
                  <Link to={item.to} className="text-sm text-paper/65 transition-colors hover:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-teal">{site.contact.newsletter.eyebrow}</h2>
            <p className="mt-6 font-display text-2xl leading-tight tracking-tight">
              {site.contact.newsletter.title}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paper/55">{site.contact.newsletter.body}</p>
            <NewsletterForm />
            <Link
              to={site.contact.href}
              className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent"
            >
              {site.contact.label}
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-[11px] uppercase tracking-[0.16em] text-paper/65 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>{site.description}</span>
        </div>

        <div
          aria-hidden="true"
          className="mt-10 select-none overflow-hidden font-display text-[23vw] font-bold leading-[0.75] tracking-display text-white/[0.04] after:content-['e2e']"
        />
      </Container>
    </footer>
  )
}

export default Footer
