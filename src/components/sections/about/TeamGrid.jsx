import { useState } from 'react'
import { about } from '../../../data/about'
import { imageSrcSet } from '../../../lib/images'
import { Container } from '../../ui/Container'
import { Reveal } from '../../ui/Reveal'
import { SectionHeading } from '../../ui/SectionHeading'

function TeamCard({ member, index }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <Reveal as="li" key={member.id} delay={(index % 4) * 0.05}>
      <article className="group relative aspect-[4/5] overflow-hidden border border-white/10 bg-ink-soft/40">
        <img
          src={member.image.src}
          srcSet={imageSrcSet(member.image, [320, 600, 900])}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 90vw"
          alt={member.image.alt}
          width={member.image.width}
          height={member.image.height}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-hover:opacity-90 group-hover:grayscale-0 group-focus-within:scale-[1.05] group-focus-within:opacity-90 group-focus-within:grayscale-0 ${
            expanded ? 'scale-[1.05] opacity-90 grayscale-0' : 'opacity-70 grayscale'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <p className="eyebrow text-teal">{member.role}</p>
          <h3 className="mt-3 text-2xl leading-tight tracking-tight">{member.name}</h3>
          <p
            className={`mt-3 text-sm leading-relaxed text-paper/70 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 ${
              expanded ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
            }`}
          >
            {member.note}
          </p>
        </div>
        <span
          className={`absolute right-4 top-4 grid h-8 w-8 place-items-center border border-white/20 bg-ink/60 text-accent transition-transform duration-500 group-hover:rotate-45 group-focus-within:rotate-45 ${
            expanded ? 'rotate-45' : ''
          }`}
        >
          +
        </span>
        <button
          type="button"
          onClick={() => setExpanded((current) => !current)}
          aria-expanded={expanded}
          aria-label={`${expanded ? 'Hide' : 'Show'} note about ${member.name}`}
          className="absolute inset-0 z-10 h-full w-full bg-transparent"
        />
      </article>
    </Reveal>
  )
}

export function TeamGrid() {
  return (
    <section className="bg-ink py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={about.team.eyebrow} title={about.team.title} />

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {about.team.members.map((member, index) => (
            <TeamCard key={member.id} member={member} index={index} />
          ))}
        </ul>
      </Container>
    </section>
  )
}

export default TeamGrid
