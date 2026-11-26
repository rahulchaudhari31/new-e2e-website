export function SectionHeading({
  eyebrow,
  title,
  index,
  as: Tag = 'h2',
  tone = 'dark',
  className = '',
  children,
}) {
  const isLight = tone === 'light'

  return (
    <div className={`grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,2fr)] ${className}`}>
      <div className="flex items-baseline gap-4 lg:block">
        {index && (
          <span
            className={`font-display text-5xl font-medium leading-none tracking-display lg:text-6xl ${
              isLight ? 'text-accent-dark' : 'text-accent'
            }`}
          >
            {index}
          </span>
        )}
        {eyebrow && (
          <p className={`eyebrow mt-4 ${isLight ? 'text-teal-dark' : 'text-teal'}`}>{eyebrow}</p>
        )}
      </div>
      <div className={`border-t pt-6 lg:pt-8 ${isLight ? 'border-ink/15' : 'border-white/10'}`}>
        {title && (
          <Tag className="max-w-4xl text-[clamp(2.4rem,5.5vw,5.75rem)] font-semibold leading-[0.95]">
            {title}
          </Tag>
        )}
        {children}
      </div>
    </div>
  )
}

export default SectionHeading
