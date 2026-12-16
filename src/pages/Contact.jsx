import { site } from '../data/site'
import { faqSchema, localBusinessSchema } from '../data/structuredData'
import { Seo } from '../components/seo/Seo'
import { FlowBackground } from '../components/animations/FlowBackground'
import { ContactDetails } from '../components/sections/contact/ContactDetails'
import { ContactFaq } from '../components/sections/contact/ContactFaq'
import { ContactForm } from '../components/sections/contact/ContactForm'
import { Container } from '../components/ui/Container'
import { Reveal } from '../components/ui/Reveal'

export function Contact() {
  return (
    <>
      <Seo
        title="Contact"
        description="Contact e2e Cyber Solutions at 1204b Stratford Road, Birmingham. Call 0121 271 0369 or send a project enquiry."
        path="/contact"
        jsonLd={[localBusinessSchema, faqSchema(site.contact.faq, 'Contact questions')]}
      />

      <section className="relative isolate overflow-hidden border-b border-white/10 bg-ink pb-24 pt-32 sm:pb-32 sm:pt-40">
        <FlowBackground intensity="subtle" />
        <Container className="relative z-10">
          <Reveal>
            <p className="eyebrow flex items-center gap-4 text-teal">
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
              Contact
            </p>
            <h1 className="mt-8 max-w-[16ch] text-[clamp(2.8rem,6vw,5.75rem)] font-semibold leading-[0.93] tracking-display">
              Let’s get you started.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-paper/60">
              We are here to help you build a strong digital presence. Choose a service, add a few details and
              we will take it from there.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
            <Reveal delay={0.06}>
              <ContactDetails />
            </Reveal>
            <Reveal delay={0.12}>
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </section>

      <ContactFaq />
    </>
  )
}

export default Contact
