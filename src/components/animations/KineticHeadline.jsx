import { Fragment } from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.02 } },
}

const word = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export function KineticHeadline({ text, className = '' }) {
  const reducedMotion = useReducedMotion()
  const words = text.split(' ')

  if (reducedMotion) {
    return <span className={className}>{text}</span>
  }

  return (
    <span className={className}>
      <motion.span
        aria-hidden="true"
        variants={container}
        initial="hidden"
        animate="visible"
        className="inline"
      >
        {words.map((item, index) => (
          <Fragment key={`${item}-${index}`}>
            <span className="-mb-[0.08em] inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span variants={word} className="inline-block">
                {item}
              </motion.span>
            </span>
            {index < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </motion.span>
    </span>
  )
}

export default KineticHeadline
