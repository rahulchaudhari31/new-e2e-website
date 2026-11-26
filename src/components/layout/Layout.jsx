import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scheduleScrollTriggerRefresh } from '../../lib/gsap'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { FloatingContact } from './FloatingContact'
import { CookieBanner } from './CookieBanner'
import { PageLoader } from '../animations/PageLoader'
import { CustomCursor } from '../animations/CustomCursor'
import { PageTransition } from '../animations/PageTransition'
import { useScrollToTop } from '../../hooks/useScrollToTop'

export function Layout({ children }) {
  const location = useLocation()
  useScrollToTop()

  useEffect(() => {
    const onAssetLoad = (event) => {
      if (event.target instanceof HTMLImageElement) scheduleScrollTriggerRefresh(80)
    }

    window.addEventListener('load', onAssetLoad, true)
    document.fonts?.ready.then(() => scheduleScrollTriggerRefresh(80))

    return () => window.removeEventListener('load', onAssetLoad, true)
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-ink">
      <a
        href="#main-content"
        className="sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:not-sr-only focus:bg-accent focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>
      <PageLoader />
      <Navbar key={location.pathname} />
      <PageTransition>
        <div className="flex min-h-screen flex-col">{children}</div>
      </PageTransition>
      <Footer />
      <FloatingContact />
      <CookieBanner />
      <CustomCursor />
    </div>
  )
}

export default Layout
