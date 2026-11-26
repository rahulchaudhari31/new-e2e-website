import { ServicePageLayout } from '../components/layout/ServicePageLayout'
import { WordPressCapabilities } from '../components/sections/services/WordPressCapabilities'
import { servicePages } from '../data/services'

export function WordPressWebsites() {
  return (
    <ServicePageLayout page={servicePages.wordpress}>
      <WordPressCapabilities items={servicePages.wordpress.capabilities} />
    </ServicePageLayout>
  )
}

export default WordPressWebsites
