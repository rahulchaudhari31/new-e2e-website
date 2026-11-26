import { Seo } from '../components/seo/Seo'
import { Hero } from '../components/sections/Hero'
import { TrustStrip } from '../components/sections/TrustStrip'
import { AboutTeaser } from '../components/sections/AboutTeaser'
import { ServicesGrid } from '../components/sections/ServicesGrid'
import { ProcessPreview } from '../components/sections/ProcessPreview'
import { Pillars } from '../components/sections/Pillars'
import { FeaturedWork } from '../components/sections/FeaturedWork'
import { Testimonials } from '../components/sections/Testimonials'
import { FinalCta } from '../components/sections/FinalCta'
import { site } from '../data/site'
import { localBusinessSchema, organizationSchema, websiteSchema } from '../data/structuredData'

export function Home() {
  return (
    <>
      <Seo
        title={site.name}
        description={site.description}
        path="/"
        jsonLd={[organizationSchema, websiteSchema, localBusinessSchema]}
      />
      <Hero />
      <TrustStrip />
      <AboutTeaser />
      <ServicesGrid />
      <ProcessPreview />
      <Pillars />
      <FeaturedWork />
      <Testimonials />
      <FinalCta />
    </>
  )
}

export default Home
