import type { Metadata } from 'next'
import { DM_Serif_Display, Outfit, Syne } from 'next/font/google'

import CustomCursor from '@/components/CustomCursor'

import '@/styles/globals.css'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-syne',
})

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-dm-serif',
})

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-outfit',
})

export const metadata: Metadata = {
  title: 'Forge Labs — Digital Product Studio',
  description:
    'We build SaaS apps, Shopify stores, AI tools, and marketing sites that convert.',
  openGraph: {
    title: 'Forge Labs — Digital Product Studio',
    description:
      'We build SaaS apps, Shopify stores, AI tools, and marketing sites that convert.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${syne.variable} ${dmSerif.variable} ${outfit.variable} font-sans antialiased`}
      >
        <CustomCursor />
        {children}
      </body>
    </html>
  )
}
