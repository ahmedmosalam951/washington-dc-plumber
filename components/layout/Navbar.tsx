'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Menu, X, Wrench } from 'lucide-react'
import { useScrolled } from '@/hooks/useScrolled'
import { cn } from '@/lib/utils'
import { PHONE_HREF, PHONE_NUMBER } from '@/lib/data'
import { COMPANY_NAME, navLinks as links } from '@/lib/data'

export default function Navbar() {
  const scrolled = useScrolled(20)
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-navy-900/95 backdrop-blur-xl border-b border-white/10 py-0'
            : 'bg-navy-900/80 backdrop-blur-lg py-0'
        )}
      >
        <nav className="max-w-6xl mx-auto px-6 h-[70px] flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group" aria-label="Home">
            <div className="w-9 h-9 bg-gold rounded-lg flex items-center justify-center shrink-0 
              group-hover:bg-gold-light transition-colors duration-200">
              <Wrench size={18} className="text-white" />
            </div>
            <div>
              <span className="font-syne text-[15px] font-bold text-white block leading-tight">
                {COMPANY_NAME}
              </span>
              <span className="text-[11px] text-navy-300 font-dm leading-tight block">
                Professional Plumbing Services
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-white/70 hover:text-white text-sm font-dm transition-colors duration-200 bg-transparent border-none cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={PHONE_HREF}
              className="flex items-center gap-2 border border-white/20 text-white text-sm 
                px-4 py-2 rounded-lg hover:bg-white/10 transition-all duration-200 font-dm"
            >
              <Phone size={14} />
              {PHONE_NUMBER}
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
              className="btn-gold"
            >
              Book Service
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[70px] left-0 right-0 z-40 bg-navy-900/98 backdrop-blur-xl 
              border-b border-white/10 lg:hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {links.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-white/80 hover:text-white text-base font-dm text-left 
                    py-2 border-b border-white/5 bg-transparent border-x-0 border-t-0 cursor-pointer 
                    transition-colors duration-200"
                >
                  {link.label}
                </button>
              ))}
              <div className="flex flex-col gap-3 pt-2">
                <a href={PHONE_HREF} className="btn-navy-outline justify-center">
                  <Phone size={16} />
                  Call {PHONE_NUMBER}
                </a>
                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
                  className="btn-gold justify-center"
                >
                  Book Service
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
