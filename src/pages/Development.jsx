import { ServicePageLayout } from '../components/layout/ServicePageLayout'
import { WebsiteTypeTabs } from '../components/sections/services/WebsiteTypeTabs'
import { servicePages } from '../data/services'

export function Development() {
  return (
    <ServicePageLayout page={servicePages.development}>
      <WebsiteTypeTabs types={servicePages.development.websiteTypes} />
    </ServicePageLayout>
  )
}

export default Development
