import { Seo } from '../components/seo/Seo'
import { howWeWork } from '../data/howWeWork'
import { faqSchema } from '../data/structuredData'
import { EndToEndFlow } from '../components/sections/EndToEndFlow'
import { Deliverables } from '../components/sections/Deliverables'
import { Faq } from '../components/sections/Faq'
import { ProcessCta } from '../components/sections/ProcessCta'

export function HowWeWork() {
  return (
    <>
      <Seo
        title="Our Process"
        description="See how e2e Cyber Solutions takes projects from discovery and strategy through design, build, launch and growth."
        path="/how-we-work"
        jsonLd={faqSchema(howWeWork.faq.items, 'Process questions')}
      />
      <EndToEndFlow mode="full" />
      <Deliverables />
      <Faq />
      <ProcessCta />
    </>
  )
}

export default HowWeWork
