'use client'

import { motion } from 'framer-motion'
import { Phone, CalendarCheck, ShieldCheck, Star, Zap, Wrench } from 'lucide-react'
import { PHONE_HREF, PHONE_NUMBER, SMS_HREF } from '@/lib/data'

const badges = [
  { icon: Star, label: '5-Star Rated' },
  { icon: ShieldCheck, label: 'Licensed & Insured' },
  { icon: Zap, label: 'Same-Day Service' },
]

const statCards = [
  { num: '15+', label: 'Years Experience', delay: 0 },
  { num: '5K+', label: 'Happy Clients', delay: 0.2 },
]

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      className="min-h-screen bg-navy-900 relative flex items-center overflow-hidden pt-[70px]"
      aria-label="Hero section"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
      <div className="absolute inset-0 bg-grid pointer-events-none" />

      {/* Ambient glow blobs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-ocean/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 py-20 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Content */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 bg-gold/10 border border-gold/30 
                rounded-full px-4 py-2 mb-6"
            >
              <span className="w-2 h-2 bg-gold rounded-full animate-pulse-dot" />
              <span className="text-xs text-gold font-medium tracking-wide">
                24/7 Emergency Response Available
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-syne text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white 
                leading-[1.05] mb-5"
            >
              Fast &amp; Reliable{' '}
              <span className="text-gold">Plumbing Services</span>{' '}
              in Washington DC
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-white/60 leading-relaxed mb-8 max-w-lg"
            >
              DC&apos;s most trusted plumbing team — licensed, insured, and ready around the
              clock. From burst pipes to full remodels, we handle every job with precision and care.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              <button
                onClick={scrollToContact}
                className="btn-gold text-base px-7 py-3.5"
              >
                <CalendarCheck size={18} />
                Book Service
              </button>
              <a
                href={PHONE_HREF}
                className="btn-navy-outline text-base px-7 py-3.5"
              >
                <Phone size={18} />
                Call Now — {PHONE_NUMBER}
              </a>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-2.5"
            >
              {badges.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 bg-white/[0.05] border border-white/10 
                    rounded-lg px-3.5 py-2"
                >
                  <Icon size={15} className="text-gold" />
                  <span className="text-xs text-white/70 font-medium">{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            {/* Main card */}
            <div className="relative bg-white/[0.04] border border-white/[0.08] rounded-3xl 
              overflow-hidden aspect-[4/4.5] flex items-center justify-center">
              {/* Inner glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-ocean/30 pointer-events-none" />

              {/* Icon display */}
              <div className="relative z-10 text-center px-8">
                <div className="text-8xl animate-float mb-6">🔩</div>
                <h3 className="font-syne text-xl font-bold text-white mb-2">
                  Expert Plumbers On Call
                </h3>
                <p className="text-sm text-navy-300">
                  Licensed professionals serving all of DC &amp; surrounding areas
                </p>

                {/* Emergency CTA inside card */}
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2 bg-gold/90 hover:bg-gold text-white 
                    font-semibold px-5 py-2.5 rounded-xl mt-6 text-sm transition-all duration-200 
                    hover:shadow-gold font-dm"
                >
                  <Phone size={15} />
                  Emergency? Call Now
                </a>
              </div>

              {/* Decorative rings */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-64 h-64 border border-white/[0.04] rounded-full" />
                <div className="absolute w-44 h-44 border border-white/[0.06] rounded-full" />
              </div>
            </div>

            {/* Floating stat cards */}
            {statCards.map(({ num, label, delay }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 + delay }}
                className={`absolute bg-white/[0.07] backdrop-blur-xl border border-white/10 
                  rounded-2xl px-5 py-3.5 animate-float-delayed
                  ${num === '15+' ? '-top-4 -left-8' : '-bottom-4 -right-8'}`}
              >
                <div className="font-syne text-2xl font-extrabold text-gold">{num}</div>
                <div className="text-xs text-navy-300 mt-0.5">{label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/[0.02] to-transparent pointer-events-none" />
    </section>
  )
}
