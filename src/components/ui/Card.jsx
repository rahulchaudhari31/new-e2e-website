export function Card({ as: Tag = 'div', index, title, children, className = '', accent = false }) {
  return (
    <Tag
      className={`group relative flex min-h-[280px] flex-col justify-between overflow-hidden border border-white/10 bg-ink-soft/40 p-6 transition-colors duration-300 hover:border-white/25 sm:p-8 ${className}`}
    >
      <span
        className={`absolute left-0 top-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${accent ? 'bg-teal' : 'bg-accent'}`}
      />
      <div className="flex items-start justify-between gap-6">
        {index && (
          <span className="font-display text-4xl font-medium tracking-display text-white/25">
            {index}
          </span>
        )}
        {accent && <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />}
      </div>
      <div className="mt-12">
        {title && <h3 className="text-2xl leading-tight sm:text-3xl">{title}</h3>}
        {children && <div className="mt-4 text-sm leading-relaxed text-paper/60">{children}</div>}
      </div>
    </Tag>
  )
}

export default Card
