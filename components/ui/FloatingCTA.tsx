'use client'

import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'
import { PHONE_HREF, PHONE_NUMBER } from '@/lib/data'

export default function FloatingCTA() {
  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5, duration: 0.5 }}
    >
      <a
        href={PHONE_HREF}
        className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white 
          font-semibold px-5 py-3 rounded-full shadow-sticky transition-all duration-200 
          hover:-translate-y-0.5 font-dm text-sm whitespace-nowrap"
        aria-label={`Call us at ${PHONE_NUMBER}`}
      >
        <Phone size={16} />
        <span className="hidden sm:inline">Call Now — 24/7</span>
        <span className="sm:hidden">{PHONE_NUMBER}</span>
      </a>
    </motion.div>
  )
}
