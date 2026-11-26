let loader
let gsapInstance
let scrollTriggerInstance
let refreshTimer

export function loadGsap() {
  if (!loader) {
    loader = Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([gsapModule, scrollTriggerModule]) => {
        gsapInstance = gsapModule.default
        scrollTriggerInstance = scrollTriggerModule.ScrollTrigger
        gsapInstance.registerPlugin(scrollTriggerInstance)
        return { gsap: gsapInstance, ScrollTrigger: scrollTriggerInstance }
      },
    )
  }
  return loader
}

export function getGsap() {
  return gsapInstance
}

export function getScrollTrigger() {
  return scrollTriggerInstance
}

export function scheduleScrollTriggerRefresh(delay = 120) {
  if (refreshTimer) window.clearTimeout(refreshTimer)
  refreshTimer = window.setTimeout(() => {
    refreshTimer = null
    loadGsap().then(({ ScrollTrigger }) => ScrollTrigger.refresh())
  }, delay)
}
