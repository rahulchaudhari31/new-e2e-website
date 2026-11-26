import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useSmoothScroll } from '../components/animations/SmoothScrollProvider'
import { scheduleScrollTriggerRefresh } from '../lib/gsap'

export function useScrollToTop() {
  const { pathname } = useLocation()
  const lenis = useSmoothScroll()

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }

    const frame = window.requestAnimationFrame(() => scheduleScrollTriggerRefresh())
    return () => window.cancelAnimationFrame(frame)
  }, [pathname, lenis])
}

export default useScrollToTop
