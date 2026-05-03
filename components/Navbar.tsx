'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { fadeDown } from '@/lib/animations'
import { cn } from '@/lib/utils'
import { useScrolled } from '@/hooks/useScrolled'

const NAV_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
] as const

/** Reserved: activate via `pathname` + hash when sections ship. */
function isNavItemActive(_href: string, _pathname: string | null): boolean {
  void _href
  void _pathname
  return false
}

export interface NavbarProps {}

export default function Navbar(_props: NavbarProps) {
  const pathname = usePathname()
  const scrolled = useScrolled(50)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [mobileOpen])

  return (
    <motion.header
      variants={fadeDown}
      initial="hidden"
      animate="visible"
      className={cn(
        'fixed top-0 z-50 w-full transition-all duration-300',
        scrolled ? 'border-b border-black/[0.07] bg-white/80 backdrop-blur-md' : 'border-b border-transparent bg-white/80 backdrop-blur-md',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-6">
        <Link href="/" className="relative z-10 shrink-0">
          <Image
            src="/logo.png"
            alt="Forge Labs"
            width={193}
            height={44}
            className="h-11 w-auto"
            priority
          />
        </Link>

        <nav
          className="hidden flex-1 items-center justify-center gap-9 md:flex"
          aria-label="Primary"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                'font-sans text-sm transition-colors duration-200',
                isNavItemActive(item.href, pathname)
                  ? 'text-accent'
                  : 'text-text-muted hover:text-brand-dark',
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <a
            href="#contact"
            className="rounded-full bg-accent px-5 py-2 font-sans text-sm font-medium text-white transition-all duration-200 hover:scale-[1.02] hover:bg-accent-hover active:scale-[0.98]"
          >
            Start a project →
          </a>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full text-brand-dark md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="h-5 w-5" strokeWidth={1.75} /> : <Menu className="h-5 w-5" strokeWidth={1.75} />}
            <span className="sr-only">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.div
              id="mobile-nav"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-black/[0.06] bg-white/95 backdrop-blur-md md:hidden"
            >
              <div className="flex flex-col gap-1 px-6 py-4">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'rounded-lg px-3 py-3 font-sans text-sm transition-colors duration-200',
                      isNavItemActive(item.href, pathname)
                        ? 'text-accent'
                        : 'text-text-muted hover:bg-accent-tint/60 hover:text-brand-dark',
                    )}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  className="mt-3 rounded-full bg-accent px-5 py-3 text-center font-sans text-sm font-medium text-white transition-all duration-200 hover:bg-accent-hover active:scale-[0.98]"
                  onClick={() => setMobileOpen(false)}
                >
                  Start a project →
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
    </motion.header>
  )
}
