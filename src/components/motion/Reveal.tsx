import { motion } from 'framer-motion'
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'

// Source site uses Elementor `fadeInUp` entrance animations (animate.css):
// opacity 0→1 + translateY up, ~1s, ease, with per-element delays of 100ms+.
const EASE = [0.25, 0.46, 0.45, 0.94] as const // ease-out-quad

type RevealProps<T extends ElementType> = {
  as?: T
  /** seconds — source uses 0.1s increments between siblings */
  delay?: number
  /** px travel — source fadeInUp travels ~40px */
  y?: number
  className?: string
  children?: ReactNode
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>

export default function Reveal<T extends ElementType = 'div'>({
  as,
  delay = 0,
  y = 40,
  className,
  children,
  ...rest
}: RevealProps<T>) {
  const tag = (as ?? 'div') as ElementType
  const MotionTag = motion.create(tag)
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
