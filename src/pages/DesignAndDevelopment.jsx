import { ServicePageLayout } from '../components/layout/ServicePageLayout'
import { RedesignSlider, TechStackWall } from '../components/sections/services/RedesignAndStack'
import { servicePages } from '../data/services'

export function DesignAndDevelopment() {
  const page = servicePages.designAndDevelopment

  return (
    <ServicePageLayout page={page}>
      <RedesignSlider redesign={page.redesign} />
      <TechStackWall items={page.techStack} />
    </ServicePageLayout>
  )
}

export default DesignAndDevelopment
