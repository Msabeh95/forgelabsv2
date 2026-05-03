'use client'

import { motion } from 'framer-motion'
import { useId } from 'react'

import { fadeIn, fadeUp } from '@/lib/animations'

function GrainOverlay() {
  const rawId = useId()
  const filterId = `grain-${rawId.replace(/:/g, '')}`

  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.35]"
      aria-hidden
    >
      <defs>
        <filter id={filterId} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="4"
            stitchTiles="stitch"
            result="noise"
          />
          <feColorMatrix
            type="saturate"
            values="0"
            in="noise"
            result="mono"
          />
        </filter>
      </defs>
      <rect width="100%" height="100%" filter={`url(#${filterId})`} opacity="0.09" />
    </svg>
  )
}

function DecorativeF() {
  /* Viewport scale tracks headline `clamp(3rem, 6.5vw, 5.25rem)` energy; 1536×1024 asset */
  return (
    <div
      className="relative flex w-[clamp(17rem,31vw,25.5rem)] max-w-full shrink-0 aspect-[1536/1024] items-center justify-center"
      style={{
        filter: 'drop-shadow(0 0 80px rgba(91, 123, 255, 0.25))',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/forge-hero-mark.svg"
        width={408}
        height={272}
        alt=""
        className="h-full w-full object-contain object-center"
        aria-hidden
      />
    </div>
  )
}

export interface HeroProps {}

export default function Hero(_props: HeroProps) {
  return (
    <section
      className="relative min-h-screen overflow-hidden lg:overflow-visible"
      style={{
        background:
          'radial-gradient(ellipse 800px 450px at 70% 20%, #EEF1FF 0%, transparent 65%), #FAFAFA',
      }}
    >
      <GrainOverlay />

      {/* Roams across most of the hero; sits behind copy (z-10 grid below). */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] hidden min-h-[100svh] lg:block"
        aria-hidden
      >
        <motion.div
          className="absolute left-[56%] top-[34%] w-[clamp(14rem,30vw,26rem)] max-w-[min(92vw,28rem)] -translate-x-1/2 -translate-y-1/2 will-change-transform"
          animate={{
            x: [0, 200, -220, 180, -160, 140, -100, 0],
          }}
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <motion.div
            className="will-change-transform"
            animate={{
              y: [0, -140, 120, -180, 150, -110, 90, 0],
            }}
            transition={{
              duration: 19,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <DecorativeF />
          </motion.div>
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-x-8 gap-y-10 px-6 pb-16 pt-24 lg:gap-y-14">
        <div className="max-w-[580px] justify-self-start space-y-0 lg:row-start-1">
          <h1 className="font-sans text-[clamp(3rem,6.5vw,5.25rem)] font-semibold leading-[1.05] tracking-tight text-brand-dark">
            <motion.span
              className="block"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.15 }}
            >
              Your next product,
            </motion.span>
            <motion.span
              className="mt-1 block"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.25 }}
            >
              <span className="text-accent">right.</span>
            </motion.span>
          </h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4 }}
            className="mt-16 max-w-lg font-sans text-xl font-light leading-relaxed text-text-muted sm:mt-20"
          >
            Most developers build what you ask for. We build what your users actually need — then
            ship it fast.
          </motion.p>
        </div>

        <div className="col-span-full flex w-full flex-col items-center lg:row-start-2">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.55 }}
            className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4"
          >
            <motion.a
              href="#contact"
              className="inline-flex w-full max-w-xs justify-center rounded-full bg-accent px-8 py-3.5 font-sans text-base font-medium text-white transition-colors duration-200 hover:bg-accent-hover sm:w-auto sm:max-w-none"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Start a project →
            </motion.a>
            <motion.a
              href="#work"
              className="inline-flex w-full max-w-xs justify-center rounded-full border border-brand-dark/15 bg-white/70 px-8 py-3.5 font-sans text-base font-medium text-brand-dark backdrop-blur-sm transition-all duration-200 hover:border-accent/35 hover:bg-accent-tint/60 sm:w-auto sm:max-w-none"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              See what we&apos;ve built
            </motion.a>
          </motion.div>

          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.65 }}
            className="mt-10 flex w-full flex-wrap justify-center gap-x-8 gap-y-3 font-sans text-sm text-text-muted"
          >
            <span>
              <span className="font-medium text-accent">✓</span> Reply within 24 hrs
            </span>
            <span>
              <span className="font-medium text-accent">✓</span> Fixed-price quotes
            </span>
            <span>
              <span className="font-medium text-accent">✓</span> 50+ products shipped
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
