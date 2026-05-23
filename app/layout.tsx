import type { Metadata } from 'next'
import { Syne, DM_Sans } from 'next/font/google'
import '@/styles/globals.css'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Washington DC Plumber | 24/7 Emergency Plumbing Services',
  description:
    "DC's most trusted plumbing team. Licensed, insured, and available 24/7 for emergency plumbing, drain cleaning, water heater repair, leak detection, and more across Washington DC, Maryland & Northern Virginia.",
  keywords: [
    'plumber Washington DC',
    'emergency plumber DC',
    'drain cleaning DC',
    'water heater repair DC',
    'licensed plumber DC',
    '24/7 plumber Washington DC',
    'pipe repair DC',
    'plumbing services DC',
  ],
  authors: [{ name: 'Washington DC Plumber' }],
  openGraph: {
    title: 'Washington DC Plumber | 24/7 Emergency Plumbing Services',
    description:
      "DC's most trusted plumbing team. Licensed, insured, and available 24/7 for all your plumbing needs.",
    type: 'website',
    locale: 'en_US',
    siteName: 'Washington DC Plumber',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Washington DC Plumber | 24/7 Emergency Plumbing Services',
    description:
      "DC's most trusted plumbing team. Licensed, insured, and available 24/7.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://washingtondcplumber.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="font-dm antialiased">{children}</body>
    </html>
  )
}
