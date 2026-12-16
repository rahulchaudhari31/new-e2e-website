import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const LINES = 14

export function FlowBackground({ tone = 'dark', intensity = 'normal' }) {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return undefined

    let width = 0
    let height = 0
    let frame = 0
    let visible = true

    const yAt = (x, i, t) =>
      height * (0.18 + (i / LINES) * 0.72) +
      Math.sin(x * 0.004 + t * 0.6 + i * 0.45) * height * 0.09 +
      Math.sin(x * 0.0017 - t * 0.35 + i * 0.9) * height * 0.06

    const draw = (ms) => {
      const t = ms / 1000
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < LINES; i += 1) {
        const color = i % 3 === 0 ? '255,122,26' : '47,211,154'
        ctx.beginPath()
        for (let x = 0; x <= width + 12; x += 12) ctx.lineTo(x, yAt(x, i, t))
        ctx.strokeStyle = `rgba(${color},${intensity === 'subtle' ? 0.09 : 0.2})`
        ctx.lineWidth = 1
        ctx.stroke()

        const head = ((t * (60 + i * 7) + i * 211) % (width + 240)) - 120
        for (let k = 0; k < 18; k += 1) {
          const x = head - k * 6
          ctx.beginPath()
          ctx.moveTo(x, yAt(x, i, t))
          ctx.lineTo(x - 6, yAt(x - 6, i, t))
          const trailOpacity = intensity === 'subtle' ? 0.42 : 0.9
          ctx.strokeStyle = `rgba(${color},${trailOpacity * (1 - k / 18)})`
          ctx.lineWidth = 2
          ctx.stroke()
        }
      }
    }

    const loop = (ms) => {
      draw(ms)
      frame = requestAnimationFrame(loop)
    }
    const sync = () => {
      cancelAnimationFrame(frame)
      if (!reducedMotion && visible) frame = requestAnimationFrame(loop)
    }
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      draw(0)
    }

    const sizes = new ResizeObserver(resize)
    sizes.observe(canvas)
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    seen.observe(canvas)
    resize()
    sync()

    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      seen.disconnect()
    }
  }, [intensity, reducedMotion])

  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            tone === 'light'
              ? 'radial-gradient(60% 55% at 85% 15%, rgba(255,122,26,0.12), transparent), radial-gradient(70% 70% at 10% 90%, rgba(47,211,154,0.12), transparent)'
              : 'radial-gradient(60% 55% at 85% 15%, rgba(255,122,26,0.22), transparent), radial-gradient(70% 70% at 10% 90%, rgba(47,211,154,0.2), transparent)',
        }}
      />
      <canvas ref={ref} className={`absolute inset-0 h-full w-full ${tone === 'light' ? 'opacity-60' : ''}`} />
      {tone === 'dark' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent" />
        </>
      )}
    </div>
  )
}
