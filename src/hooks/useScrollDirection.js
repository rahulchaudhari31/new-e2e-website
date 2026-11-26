import { useEffect, useState } from 'react'

export function useScrollDirection(threshold = 8) {
  const [direction, setDirection] = useState('up')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY
    let frame = null

    const onScroll = () => {
      if (frame) return

      frame = window.requestAnimationFrame(() => {
        const currentY = window.scrollY
        const delta = currentY - lastY

        if (Math.abs(delta) > threshold) {
          setDirection(delta > 0 ? 'down' : 'up')
          lastY = currentY
        }

        setScrolled(currentY > 24)
        frame = null
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [threshold])

  return { direction, scrolled }
}

export default useScrollDirection
