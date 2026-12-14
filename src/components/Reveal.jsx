import { motion } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1]

/** Splits text into lines/words and slides each up from a mask. */
export function RevealText({ text, as: Tag = 'span', className = '', delay = 0, stagger = 0.06, once = true, inView = true, wordClassName = '' }) {
  const words = text.split(' ')
  const MotionTag = motion[Tag] || motion.span
  const animateProps = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once, margin: '-10% 0px' } }
    : { initial: 'hidden', animate: 'show' }
  return (
    <MotionTag
      className={className}
      {...animateProps}
      variants={{ show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className={`inline-block ${wordClassName}`}
            variants={{ hidden: { y: '110%', rotate: 4 }, show: { y: '0%', rotate: 0, transition: { duration: 1, ease } } }}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}

/** Generic fade-up on enter. */
export function Reveal({ children, delay = 0, y = 40, className = '', as = 'div', once = true }) {
  const Comp = motion[as] || motion.div
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-8% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </Comp>
  )
}

export const staggerParent = (stagger = 0.08, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
})
export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}
export { ease }
