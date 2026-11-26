import { createContext, useContext, useEffect, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { loadGsap } from '../../lib/gsap'

export const LenisContext = createContext(null)

export function SmoothScrollProvider({ children }) {
  const [lenis, setLenis] = useState(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return undefined

    let cancelled = false
    let gsap
    let instance
    let tick
    let update

    Promise.all([import('lenis'), loadGsap()]).then(([{ default: Lenis }, gsapModules]) => {
      if (cancelled) return

      gsap = gsapModules.gsap
      const { ScrollTrigger } = gsapModules

      instance = new Lenis({
        anchors: true,
        autoRaf: false,
        duration: 1.05,
        overscroll: false,
        prevent: (node) => Boolean(node.closest('[data-lenis-prevent]')),
        smoothWheel: true,
        touchMultiplier: 1.1,
        wheelMultiplier: 0.9,
      })

      update = () => ScrollTrigger.update()
      instance.on('scroll', update)
      setLenis(instance)

      tick = (time) => instance?.raf(time * 1000)
      gsap.ticker.add(tick)
    })

    return () => {
      cancelled = true
      if (tick && gsap) gsap.ticker.remove(tick)
      if (instance && update) instance.off('scroll', update)
      instance?.destroy()
      setLenis(null)
    }
  }, [reducedMotion])

  return <LenisContext.Provider value={reducedMotion ? null : lenis}>{children}</LenisContext.Provider>
}

export function useSmoothScroll() {
  return useContext(LenisContext)
}

export default SmoothScrollProvider
