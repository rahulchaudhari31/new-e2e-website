import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const variants = {
  primary: 'border-accent bg-accent text-ink hover:bg-[#ff7445]',
  ghost: 'border-white/20 text-paper hover:border-accent hover:text-accent',
  light: 'border-ink/20 text-ink hover:border-accent hover:text-accent',
}

const sizes = {
  sm: 'px-4 py-2.5 text-[11px]',
  md: 'px-5 py-3.5 text-xs',
  lg: 'px-7 py-4 text-sm',
}

export function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  magnetic = true,
  withArrow = true,
  ...props
}) {
  const reducedMotion = useReducedMotion()
  const boundsRef = useRef(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 260, damping: 20 })
  const y = useSpring(rawY, { stiffness: 260, damping: 20 })

  const classes = [
    'group inline-flex items-center justify-center gap-3 rounded-full border font-semibold uppercase tracking-[0.16em] transition-colors duration-300',
    variants[variant] ?? variants.primary,
    sizes[size] ?? sizes.md,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const isExternal = Boolean(href && /^https?:\/\//.test(href))
  const componentProps = to
    ? { to, ...props }
    : href
      ? {
          href,
          ...(isExternal ? { target: '_blank', rel: 'noreferrer' } : {}),
          ...props,
        }
      : { type: props.type ?? 'button', ...props }
  const Component = to ? Link : href ? 'a' : 'button'

  const content = (
    <Component className={classes} {...componentProps}>
      <span>{children}</span>
      {withArrow && (
        <ArrowUpRight
          size={16}
          strokeWidth={2}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </Component>
  )

  if (!magnetic || reducedMotion) {
    return <span className="inline-block">{content}</span>
  }

  const onMouseEnter = (event) => {
    boundsRef.current = event.currentTarget.getBoundingClientRect()
  }

  const onMouseMove = (event) => {
    const bounds = boundsRef.current
    if (!bounds) return
    rawX.set((event.clientX - (bounds.left + bounds.width / 2)) * 0.16)
    rawY.set((event.clientY - (bounds.top + bounds.height / 2)) * 0.16)
  }

  const onMouseLeave = () => {
    boundsRef.current = null
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <motion.span
      className="magnetic inline-block"
      style={{ x, y }}
      onMouseEnter={onMouseEnter}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {content}
    </motion.span>
  )
}

export default Button
