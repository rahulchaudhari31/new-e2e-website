import { Plus } from 'lucide-react'
import { site } from '../../../data/site'
import { Container } from '../../ui/Container'
import { SectionHeading } from '../../ui/SectionHeading'

export function ContactFaq() {
  return (
    <section className="border-t border-white/10 bg-ink py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Before you write" title="A few useful answers." />

        <div className="mt-16 border-t border-white/10">
          {site.contact.faq.map((item) => (
            <details key={item.id} className="group border-b border-white/10 py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
                <span className="font-display text-xl tracking-tight text-paper sm:text-2xl">
                  {item.question}
                </span>
                <Plus
                  size={18}
                  className="shrink-0 text-accent transition-transform duration-500 group-open:rotate-45"
                />
              </summary>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-paper/60">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default ContactFaq
