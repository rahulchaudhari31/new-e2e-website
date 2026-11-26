import { ServicePageLayout } from '../components/layout/ServicePageLayout'
import { Testimonials } from '../components/sections/Testimonials'
import { FunnelVisualization, ServiceChips } from '../components/sections/services/MarketingInteractives'
import { servicePages } from '../data/services'

export function DigitalMarketing() {
  const page = servicePages.digitalMarketing

  return (
    <ServicePageLayout
      page={page}
      afterInteractive={<Testimonials />}
    >
      <FunnelVisualization funnel={page.funnel} />
      <ServiceChips chips={page.funnel.chips} />
    </ServicePageLayout>
  )
}

export default DigitalMarketing
