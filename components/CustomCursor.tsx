'use client'

import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

import { cn } from '@/lib/utils'

const SPRING = { damping: 26, stiffness: 170 }

function isTouchDevice(): boolean {
  if (typeof window === 'undefined') return false
  return 'ontouchstart' in window
}

export interface CustomCursorProps {}

export default function CustomCursor(_props: CustomCursorProps) {
  const [mounted, setMounted] = useState(false)
  const [hasMoved, setHasMoved] = useState(false)
  const [hoverInteractive, setHoverInteractive] = useState(false)

  const dotX = useMotionValue(0)
  const dotY = useMotionValue(0)
  const ringX = useMotionValue(0)
  const ringY = useMotionValue(0)

  const ringSpringX = useSpring(ringX, SPRING)
  const ringSpringY = useSpring(ringY, SPRING)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted || isTouchDevice()) return

    const isInteractive = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false
      return Boolean(
        target.closest(
          'a, button, [role="button"], input, textarea, select, [data-cursor-hover]',
        ),
      )
    }

    const onMove = (e: MouseEvent) => {
      setHasMoved(true)
      dotX.set(e.clientX)
      dotY.set(e.clientY)
      ringX.set(e.clientX)
      ringY.set(e.clientY)
      setHoverInteractive(isInteractive(e.target))
    }

    const onOver = (e: MouseEvent) => {
      setHoverInteractive(isInteractive(e.target))
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
    }
  }, [mounted, dotX, dotY, ringX, ringY])

  if (!mounted || isTouchDevice()) {
    return null
  }

  return (
    <AnimatePresence>
      <motion.div
        key="custom-cursor-root"
        className="pointer-events-none fixed inset-0 z-[9999]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {hasMoved && (
          <>
            <motion.div
              className="pointer-events-none fixed left-0 top-0 h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-dark"
              style={{ x: dotX, y: dotY }}
            />
            <motion.div
              className={cn(
                'pointer-events-none fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-accent transition-colors duration-200',
                hoverInteractive ? 'bg-accent/10' : 'bg-transparent',
              )}
              style={{ x: ringSpringX, y: ringSpringY }}
              animate={{
                width: hoverInteractive ? 52 : 34,
                height: hoverInteractive ? 52 : 34,
              }}
              transition={{
                width: { duration: 0.2, ease: 'easeOut' },
                height: { duration: 0.2, ease: 'easeOut' },
              }}
            />
          </>
        )}
      </motion.div>
    </AnimatePresence>
  )
}
