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

export function KineticHeadline({ text, className = '', underlineWords = {} }) {
  const reducedMotion = useReducedMotion()
  const words = text.split(' ')
  const renderWord = (item, index, animated = false) => {
    const key = item.toLowerCase().replace(/[^a-z]/g, '')
    const tone = underlineWords[key]
    const underlineClass =
      tone === 'teal'
        ? 'underline decoration-teal decoration-2 underline-offset-[0.12em]'
        : tone === 'accent'
          ? 'underline decoration-accent decoration-2 underline-offset-[0.12em]'
          : ''
    const content = animated ? (
      <motion.span variants={word} className={`inline-block ${underlineClass}`}>
        {item}
      </motion.span>
    ) : (
      <span className={`inline-block ${underlineClass}`}>{item}</span>
    )

    return (
      <Fragment key={`${item}-${index}`}>
        <span className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-bottom">
          {content}
        </span>
        {index < words.length - 1 ? ' ' : null}
      </Fragment>
    )
  }

  if (reducedMotion) {
    return <span className={className}>{words.map((item, index) => renderWord(item, index))}</span>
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
        {words.map((item, index) => renderWord(item, index, true))}
      </motion.span>
    </span>
  )
}

export default KineticHeadline
