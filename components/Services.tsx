'use client'

import {
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion'
import {
  Cpu,
  Layers,
  ShoppingBag,
  TrendingUp,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import {
  type CSSProperties,
  type RefObject,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

import { fadeIn, fadeUp } from '@/lib/animations'
import { cn } from '@/lib/utils'

const SCROLL_SEGMENTS = 4
const STACK_SCROLL_VH = 400

/** Mirrors `useTransform` y keys so the left rail tracks the same “front” card as the stack. */
function stackTranslateY(v: number, cardIndex: number, peelPx: number): number {
  const p = Math.min(1, Math.max(0, v))
  const step = 1 / SCROLL_SEGMENTS
  if (cardIndex === 0) {
    if (p <= step) return (-peelPx * p) / step
    return -peelPx
  }
  if (cardIndex === 1) {
    if (p <= step) return 0
    if (p >= 2 * step) return -peelPx
    return (-peelPx * (p - step)) / step
  }
  if (cardIndex === 2) {
    if (p <= 2 * step) return 0
    if (p >= 3 * step) return -peelPx
    return (-peelPx * (p - 2 * step)) / step
  }
  if (p <= 3 * step) return 0
  if (p >= 1) return -peelPx
  return (-peelPx * (p - 3 * step)) / (1 - 3 * step)
}

/** Smallest index whose card is still materially on the stack (same logic as highest z still visible). */
function frontStackCardIndex(v: number, peelPx: number): number {
  const eps = peelPx * 0.02
  const threshold = -peelPx + eps
  for (let i = 0; i < SCROLL_SEGMENTS; i++) {
    if (stackTranslateY(v, i, peelPx) > threshold) return i
  }
  return SCROLL_SEGMENTS - 1
}

type ServiceItem = {
  number: string
  title: string
  outcome: string
  description: string
  highlights: readonly [{ label: string; value: string }, { label: string; value: string }]
  Icon: LucideIcon
}

const SERVICES: readonly ServiceItem[] = [
  {
    number: '01',
    title: 'SaaS & Web Apps',
    outcome: 'Clients cut time-to-launch by 50%',
    description:
      'Custom platforms built on Next.js and Supabase. Architected to handle your first 1,000 users and your next 100,000 — without a rewrite. We handle auth, billing, dashboards, and everything in between.',
    highlights: [
      { label: 'Typical delivery', value: '6–10 weeks' },
      { label: 'Stack', value: 'Next.js · Supabase · Stripe' },
    ],
    Icon: Layers,
  },
  {
    number: '02',
    title: 'Shopify & E-commerce',
    outcome: 'Avg. 28% uplift in conversion rate',
    description:
      'Custom Liquid themes, headless Shopify builds, and deep third-party integrations. Every pixel and every flow is optimised for one thing: turning browsers into buyers.',
    highlights: [
      { label: 'Typical delivery', value: '3–6 weeks' },
      { label: 'Stack', value: 'Shopify · Hydrogen · Klaviyo' },
    ],
    Icon: ShoppingBag,
  },
  {
    number: '03',
    title: 'AI-Powered Tools',
    outcome: 'One client automated 3 full-time roles',
    description:
      'We integrate OpenAI, build fine-tuned prompt systems, and design the interfaces people actually use. From internal copilots to customer-facing AI features — practical automation that delivers ROI.',
    highlights: [
      { label: 'Typical delivery', value: '4–8 weeks' },
      { label: 'Stack', value: 'OpenAI · LangChain · Next.js' },
    ],
    Icon: Cpu,
  },
  {
    number: '04',
    title: 'Marketing & Landing Pages',
    outcome: 'Sub-2s load. Every time.',
    description:
      'Beautiful, fast, measurable. Built on Next.js with Vercel edge deployment. Every section is designed to convert — above-the-fold hooks, trust signals, frictionless CTAs. Not just pretty. Effective.',
    highlights: [
      { label: 'Typical delivery', value: '1–3 weeks' },
      { label: 'Stack', value: 'Next.js · Tailwind · Vercel' },
    ],
    Icon: Zap,
  },
] as const

function usePeelDistancePx() {
  const [peelPx, setPeelPx] = useState(960)

  useLayoutEffect(() => {
    const update = () => {
      setPeelPx(Math.round(window.innerHeight * 0.92))
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return peelPx
}

function ServiceCardArticle({
  service,
  className,
  style,
}: {
  service: ServiceItem
  className?: string
  style?: CSSProperties
}) {
  const Icon = service.Icon

  return (
    <article
      className={cn(
        'group relative w-full cursor-pointer overflow-hidden rounded-3xl border border-black/[0.07] bg-white p-8 transition-[border-color] duration-500 lg:min-h-[72vh] lg:p-12',
        'hover:border-accent/30',
        className,
      )}
      style={style}
    >
      <div className="mb-8 flex items-start justify-between">
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-widest text-accent">
            {service.number}
          </p>
          <h3 className="mt-2 font-display text-3xl font-bold leading-tight text-brand-dark lg:text-4xl">
            {service.title}
          </h3>
          <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-accent-tint px-4 py-1.5 font-sans text-sm font-medium text-accent">
            <TrendingUp className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
            {service.outcome}
          </div>
        </div>
        <div
          className={cn(
            'flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-accent-tint transition-all duration-300',
            'group-hover:bg-accent',
          )}
        >
          <Icon
            className="h-7 w-7 text-accent transition-colors duration-300 group-hover:text-white"
            strokeWidth={1.5}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 border-t border-black/[0.06] pt-8 md:grid-cols-[1fr_0.85fr]">
        <p className="font-sans text-base font-light leading-relaxed text-text-muted lg:text-lg">
          {service.description}
        </p>
        <div className="flex flex-col gap-4">
          {service.highlights.map((box) => (
            <div
              key={`${service.number}-${box.label}`}
              className="rounded-2xl border border-black/[0.05] bg-black/[0.03] p-5"
            >
              <p className="mb-1 font-sans text-xs font-medium uppercase tracking-wide text-text-muted">
                {box.label}
              </p>
              <p className="font-display text-xl font-bold text-brand-dark">{box.value}</p>
            </div>
          ))}
        </div>
      </div>

      <span
        className="pointer-events-none absolute bottom-4 right-6 select-none font-display text-[8rem] font-extrabold leading-none text-black/[0.025]"
        aria-hidden
      >
        {service.number}
      </span>
    </article>
  )
}

function DesktopStackedCards({
  scrollTrackRef,
  onProgressPhase,
}: {
  scrollTrackRef: RefObject<HTMLDivElement>
  onProgressPhase: (index: number) => void
}) {
  const peelPx = usePeelDistancePx()
  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ['start start', 'end end'],
  })

  const step = 1 / SCROLL_SEGMENTS
  const y0 = useTransform(scrollYProgress, [0, step, 1], [0, -peelPx, -peelPx])
  const y1 = useTransform(scrollYProgress, [0, step, step * 2, 1], [0, 0, -peelPx, -peelPx])
  const y2 = useTransform(
    scrollYProgress,
    [0, step * 2, step * 3, 1],
    [0, 0, -peelPx, -peelPx],
  )
  const y3 = useTransform(scrollYProgress, [0, step * 3, 1], [0, 0, -peelPx])
  const ys = [y0, y1, y2, y3] as const

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    onProgressPhase(frontStackCardIndex(v, peelPx))
  })

  useLayoutEffect(() => {
    onProgressPhase(frontStackCardIndex(scrollYProgress.get(), peelPx))
  }, [scrollYProgress, onProgressPhase, peelPx])

  return (
    <div
      ref={scrollTrackRef}
      className="relative hidden lg:block"
      style={{ height: `${STACK_SCROLL_VH}vh` }}
    >
      <div
        className={cn(
          'services-lg-sticky flex h-[90vh] w-full flex-col lg:self-start',
          'lg:top-[10vh]',
        )}
      >
        <div className="relative min-h-0 w-full flex-1">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.number}
              className="absolute left-0 right-0 top-0 will-change-transform"
              style={{
                y: ys[index],
                zIndex: 40 - index * 10,
              }}
            >
              <ServiceCardArticle service={service} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const scrollTrackRef = useRef<HTMLDivElement>(null)

  const headerInView = useInView(headerRef, { once: true, margin: '-100px' })
  const sectionInView = useInView(sectionRef, { once: true, margin: '-100px' })

  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id="services" ref={sectionRef} aria-labelledby="services-heading">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[380px_1fr] lg:gap-24">
          <div
            className={cn(
              'flex flex-col gap-8',
              'lg:services-lg-sticky lg:top-[10vh] lg:h-[90vh] lg:self-start',
            )}
          >
            <motion.div
              ref={headerRef}
              variants={fadeUp}
              initial="hidden"
              animate={headerInView ? 'visible' : 'hidden'}
              className="space-y-6"
            >
              <p className="inline-flex items-center rounded-full border border-accent/25 bg-accent-tint/60 px-3 py-1 font-sans text-xs font-medium uppercase tracking-widest text-accent">
                What we build
              </p>

              <h2
                id="services-heading"
                className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-brand-dark lg:text-5xl"
              >
                <span className="block">Four ways we</span>
                <span className="mt-1 block">deliver value.</span>
              </h2>

              <p className="max-w-lg font-sans text-base font-light leading-relaxed text-text-muted lg:text-xl">
                Every engagement is scoped, priced, and delivered with one goal: measurable results
                for your business.
              </p>

              <motion.div
                variants={fadeIn}
                initial="hidden"
                animate={sectionInView ? 'visible' : 'hidden'}
                className="relative mt-8 hidden lg:mt-10 lg:block"
                aria-label="Services in this section"
              >
                <div
                  className="pointer-events-none absolute bottom-1 left-[3px] top-1 w-px bg-black/10"
                  aria-hidden
                />
                <ul className="relative space-y-4">
                  {SERVICES.map((service, index) => {
                    const active = activeIndex === index
                    return (
                      <li key={service.number} className="flex items-center gap-3">
                        <span
                          className={cn(
                            'relative z-[1] h-2 w-2 shrink-0 rounded-full transition-all duration-300',
                            active
                              ? 'scale-125 bg-accent shadow-[0_0_8px_rgba(91,123,255,0.5)]'
                              : 'bg-black/20',
                          )}
                          aria-hidden
                        />
                        <span
                          className={cn(
                            'font-sans text-sm transition-colors duration-300',
                            active ? 'font-medium text-brand-dark' : 'text-text-muted',
                          )}
                        >
                          {service.title}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </motion.div>
            </motion.div>
          </div>

          <div className="min-w-0">
            <div className="flex flex-col gap-6 lg:hidden">
              {SERVICES.map((service) => (
                <ServiceCardArticle key={service.number} service={service} />
              ))}
            </div>

            <DesktopStackedCards
              scrollTrackRef={scrollTrackRef}
              onProgressPhase={setActiveIndex}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
