import { about } from '../data/about'
import { Seo } from '../components/seo/Seo'
import { AboutHero } from '../components/sections/about/AboutHero'
import { JourneyTimeline } from '../components/sections/about/JourneyTimeline'
import { StatsAndValues } from '../components/sections/about/StatsAndValues'
import { TeamGrid } from '../components/sections/about/TeamGrid'
import { FinalCta } from '../components/sections/FinalCta'
import { Pillars } from '../components/sections/Pillars'
import { Container } from '../components/ui/Container'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

export function About() {
  return (
    <>
      <Seo
        title="About"
        description="Meet the integrated web development, marketing and creative agency connecting Midlands businesses with their audience."
        path="/about"
      />

      <AboutHero />

      <section className="border-b border-white/10 bg-ink py-24 sm:py-32">
        <Container>
          <SectionHeading eyebrow={about.story.eyebrow} title={about.story.title}>
            <div className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-paper/60">
              {about.story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </SectionHeading>
        </Container>
      </section>

      <section className="border-b border-ink/10 bg-paper py-24 text-ink sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <Reveal>
            <p className="eyebrow text-accent">{about.positioning.eyebrow}</p>
            <h2 className="mt-6 max-w-[14ch] text-[clamp(2.4rem,4.5vw,4.5rem)] font-semibold leading-[0.98]">
              {about.positioning.title}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="font-display text-2xl leading-snug tracking-tight">{about.positioning.body}</p>
            <ul className="mt-10 border-t border-ink/15">
              {about.positioning.notes.map((note) => (
                <li key={note} className="border-b border-ink/15 py-5 text-sm leading-relaxed text-ink/65">
                  {note}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <JourneyTimeline />
      <Pillars />
      <TeamGrid />
      <StatsAndValues />
      <FinalCta />
    </>
  )
}

export default About
