import { useState } from 'react'
import {
  Boxes,
  Braces,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Layers,
  Palette,
  Server,
} from 'lucide-react'
import { imageSrcSet } from '../../../lib/images'
import { Reveal } from '../../ui/Reveal'

const icons = {
  Code2,
  Palette,
  Braces,
  Layers,
  Server,
  Database,
  Boxes,
  GitBranch,
  Cloud,
}

export function RedesignSlider({ redesign }) {
  const [value, setValue] = useState(52)

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden border border-ink/15 bg-ink">
        <img
          src={redesign.after.src}
          srcSet={imageSrcSet(redesign.after)}
          sizes="(min-width: 1024px) 50vw, 90vw"
          alt={redesign.after.alt}
          width={redesign.after.width}
          height={redesign.after.height}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}>
          <img
            src={redesign.before.src}
            srcSet={imageSrcSet(redesign.before)}
            sizes="(min-width: 1024px) 50vw, 90vw"
            alt={redesign.before.alt}
            width={redesign.before.width}
            height={redesign.before.height}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        <span className="absolute left-4 top-4 bg-ink/80 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-paper">
          {redesign.beforeLabel}
        </span>
        <span className="absolute right-4 top-4 bg-ink/80 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-paper">
          {redesign.afterLabel}
        </span>

        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-full will-change-transform"
          style={{ transform: `translateX(${value}%)` }}
        >
          <span className="absolute inset-y-0 -left-px w-0.5 bg-accent" />
          <span className="absolute left-0 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-ink bg-accent text-[10px] font-bold text-ink">
            ↔
          </span>
        </div>
      </div>

      <label htmlFor="redesign-range" className="mt-6 block text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/65">
        Drag to compare the redesign
      </label>
      <input
        id="redesign-range"
        data-redesign-range
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
        aria-valuetext={`${value}% before, ${100 - value}% after`}
        className="mt-3 w-full accent-accent"
      />
    </div>
  )
}

export function TechStackWall({ items }) {
  return (
    <div className="mt-12">
      <p className="eyebrow text-ink/65">Tools we work with</p>
      <ul className="mt-5 grid grid-cols-2 gap-px border border-ink/15 bg-ink/15 sm:grid-cols-3 lg:grid-cols-5" data-tech-stack>
        {items.map((item, index) => {
          const Icon = icons[item.icon] ?? Code2
          return (
            <Reveal as="li" key={item.label} delay={(index % 5) * 0.04} className="bg-paper">
              <div className="group flex min-h-[116px] flex-col justify-between p-5">
                <Icon
                  size={22}
                  strokeWidth={1.5}
                  className="text-ink/65 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:rotate-6 group-hover:text-accent"
                />
                <span className="text-sm font-semibold text-ink/70">{item.label}</span>
              </div>
            </Reveal>
          )
        })}
      </ul>
    </div>
  )
}

export default RedesignSlider
