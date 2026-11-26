import { Gauge, Palette, Puzzle, ShieldCheck, ShoppingCart, Wrench } from 'lucide-react'
import { Reveal } from '../../ui/Reveal'

const icons = { Palette, Puzzle, ShoppingCart, Gauge, ShieldCheck, Wrench }

export function WordPressCapabilities({ items }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-capabilities>
      {items.map((item, index) => {
        const Icon = icons[item.icon] ?? Puzzle
        return (
          <Reveal as="li" key={item.id} delay={(index % 3) * 0.06}>
            <article className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden border border-white/10 bg-ink-soft/40 p-7 text-paper transition-colors duration-300 hover:border-accent">
              <span className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-teal transition-transform duration-500 group-hover:scale-x-100 group-focus-within:scale-x-100" />
              <div className="flex items-start justify-between">
                <Icon
                  size={26}
                  strokeWidth={1.5}
                  className="text-teal transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:rotate-6 group-hover:scale-110 group-hover:text-accent"
                />
                <span className="font-display text-3xl text-white/15">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <div>
                <h3 className="text-2xl leading-tight tracking-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/55">{item.body}</p>
              </div>
            </article>
          </Reveal>
        )
      })}
    </ul>
  )
}

export default WordPressCapabilities
