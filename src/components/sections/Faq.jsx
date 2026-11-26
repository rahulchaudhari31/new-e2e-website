import { useState } from 'react'
import { Plus } from 'lucide-react'
import { howWeWork } from '../../data/howWeWork'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function Faq() {
  const { faq } = howWeWork
  const [openId, setOpenId] = useState(null)

  return (
    <section className="border-t border-white/10 bg-ink py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={faq.eyebrow} title={faq.title} />

        <div className="mt-16 border-t border-white/10">
          {faq.items.map((item) => {
            const open = openId === item.id
            return (
              <div key={item.id} className="border-b border-white/10">
                <h3>
                  <button
                    type="button"
                    id={`faq-button-${item.id}`}
                    aria-expanded={open}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenId(open ? null : item.id)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-display text-xl tracking-tight text-paper sm:text-2xl">
                      {item.question}
                    </span>
                    <Plus
                      size={18}
                      className={`shrink-0 text-accent transition-transform duration-500 ${
                        open ? 'rotate-45' : ''
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-button-${item.id}`}
                  hidden={!open}
                  className="pb-8 pr-12"
                >
                  <p className="max-w-2xl text-sm leading-relaxed text-paper/60">{item.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default Faq
