import { ServicePageLayout } from '../components/layout/ServicePageLayout'
import { ServiceList } from '../components/sections/services/ServiceList'
import { servicePages } from '../data/services'

export function Services() {
  return (
    <ServicePageLayout page={servicePages.overview}>
      <ServiceList />
    </ServicePageLayout>
  )
}

export default Services
