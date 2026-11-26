import { ServicePageLayout } from '../components/layout/ServicePageLayout'
import { DeviceSwitcher } from '../components/sections/services/DeviceSwitcher'
import { servicePages } from '../data/services'

export function WebDesign() {
  return (
    <ServicePageLayout page={servicePages.webDesign}>
      <DeviceSwitcher />
    </ServicePageLayout>
  )
}

export default WebDesign
