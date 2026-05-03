import { Fragment } from 'react'

const ITEMS = [
  'React',
  'Next.js',
  'Shopify',
  'OpenAI',
  'Tailwind',
  'Node.js',
  'TypeScript',
  'Supabase',
  'Stripe',
  'Figma',
  'Vercel',
  'Prisma',
] as const

export interface MarqueeTickerProps {}

export default function MarqueeTicker(_props: MarqueeTickerProps) {
  const loop = [...ITEMS, ...ITEMS] as const

  return (
    <div className="group border-t border-b border-black/[0.06] bg-white py-3.5 overflow-hidden">
      <div className="marquee-container">
        <div className="marquee-track animate-marquee flex items-center">
          {loop.map((item, index) => (
            <Fragment key={`${item}-${index}`}>
              {index > 0 && (
                <span
                  className="mx-5 inline-block h-1 w-1 shrink-0 rounded-full bg-accent align-middle"
                  aria-hidden
                />
              )}
              <span className="whitespace-nowrap font-sans text-sm font-medium text-text-muted">
                {item}
              </span>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  )
}
