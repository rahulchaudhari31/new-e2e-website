import { home } from '../../data/home'
import { site } from '../../data/site'
import { FlowBackground } from '../animations/FlowBackground'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function AboutTeaser() {
  const { nodes } = home.aboutTeaser

  return (
    <section id="about" className="relative isolate overflow-hidden bg-paper py-24 text-ink sm:py-32">
      <FlowBackground tone="light" intensity="subtle" />
      <Container className="relative z-10">
        <SectionHeading
          tone="light"
          index="01"
          eyebrow={home.aboutTeaser.eyebrow}
          title={home.aboutTeaser.title}
        >
          <Reveal as="p" className="mt-8 max-w-2xl text-base leading-relaxed text-ink/65 sm:text-lg">
            {home.aboutTeaser.body}
          </Reveal>
        </SectionHeading>

        <div className="mt-20 border-t border-ink/15 pt-12">
          <Reveal>
            <svg
              viewBox="0 0 720 200"
              className="w-full"
              role="img"
              aria-label={`${nodes.business} connected to ${nodes.audience} through ${nodes.bridge}`}
            >
              <path
                d="M80 100 H640"
                fill="none"
                stroke="#06231c"
                strokeOpacity="0.28"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
              <circle cx="80" cy="100" r="7" fill="#2fd39a" />
              <circle cx="640" cy="100" r="7" fill="#ff7a1a" />
              <rect x="320" y="68" width="80" height="64" fill="#06231c" />
              <text
                x="360"
                y="107"
                textAnchor="middle"
                fill="#F6F3EE"
                fontFamily="Space Grotesk, sans-serif"
                fontSize="24"
                fontWeight="600"
              >
                {nodes.bridge}
              </text>
              <text
                x="80"
                y="146"
                textAnchor="middle"
                fill="#06231c"
                fontSize="11"
                letterSpacing="2.2"
              >
                {nodes.business.toUpperCase()}
              </text>
              <text
                x="640"
                y="146"
                textAnchor="middle"
                fill="#06231c"
                fontSize="11"
                letterSpacing="2.2"
              >
                {nodes.audience.toUpperCase()}
              </text>
            </svg>
          </Reveal>
          <p className="mt-6 text-xs uppercase tracking-[0.18em] text-ink/65">{site.about.note}</p>
        </div>
      </Container>
    </section>
  )
}

export default AboutTeaser
