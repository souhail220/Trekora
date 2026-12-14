import type { Transition, Variants } from 'framer-motion'

export const defaultTransition: Transition = {
  duration: 0.25,
  ease: 'easeOut',
}

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: defaultTransition },
}
