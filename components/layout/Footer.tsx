import { Wrench, Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter, Star } from 'lucide-react'
import { PHONE_HREF, PHONE_NUMBER, EMAIL, EMAIL_HREF, COMPANY_NAME, LICENSE } from '@/lib/data'

const footerServices = [
  'Emergency Plumbing',
  'Drain Cleaning',
  'Water Heater Repair',
  'Pipe Repair & Repiping',
  'Leak Detection',
  'Sewer Line Services',
]

const footerLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Service Areas', href: '#areas' },
  { label: 'Get a Quote', href: '#contact' },
  { label: 'Privacy Policy', href: '#' },
  { label: 'License Info', href: '#' },
]

const hours = [
  { day: 'Mon – Fri', time: '7am – 8pm' },
  { day: 'Saturday', time: '8am – 6pm' },
  { day: 'Sunday', time: '9am – 5pm' },
]

export default function Footer() {
  return (
    <footer className="bg-navy-900 border-t border-white/[0.06]" role="contentinfo">
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-8">
        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-gold rounded-lg flex items-center justify-center shrink-0">
                <Wrench size={18} className="text-white" />
              </div>
              <span className="font-syne text-[15px] font-bold text-white">{COMPANY_NAME}</span>
            </div>
            <p className="text-sm text-navy-300 leading-relaxed mb-5">
              DC&apos;s most trusted plumbing team since 2009. Licensed, insured, and available 24/7 for all your plumbing needs.
            </p>
            {/* Contact Quick */}
            <div className="space-y-2 mb-5">
              <a href={PHONE_HREF} className="flex items-center gap-2 text-sm text-navy-300 hover:text-white transition-colors">
                <Phone size={13} className="text-gold shrink-0" />
                {PHONE_NUMBER}
              </a>
              <a href={EMAIL_HREF} className="flex items-center gap-2 text-sm text-navy-300 hover:text-white transition-colors">
                <Mail size={13} className="text-gold shrink-0" />
                {EMAIL}
              </a>
              <span className="flex items-center gap-2 text-sm text-navy-300">
                <MapPin size={13} className="text-gold shrink-0" />
                Washington, DC &amp; Surrounding Areas
              </span>
            </div>
            {/* Socials */}
            <div className="flex gap-2">
              {[
                { icon: Facebook, label: 'Facebook' },
                { icon: Instagram, label: 'Instagram' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Star, label: 'Reviews' },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="w-9 h-9 bg-white/[0.06] border border-white/10 rounded-lg 
                    flex items-center justify-center text-navy-300 hover:text-gold 
                    hover:bg-gold/10 hover:border-gold/30 transition-all duration-200 cursor-pointer"
                >
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-syne text-xs font-bold text-white tracking-widest uppercase mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {footerServices.map((s) => (
                <li key={s}>
                  <a href="#services" className="text-sm text-navy-300 hover:text-white transition-colors">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-syne text-xs font-bold text-white tracking-widest uppercase mb-4">
              Company
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-navy-300 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-syne text-xs font-bold text-white tracking-widest uppercase mb-4">
              Business Hours
            </h3>
            <div className="space-y-2.5">
              {hours.map(({ day, time }) => (
                <div key={day} className="flex justify-between items-center text-sm">
                  <span className="text-navy-300">{day}</span>
                  <span className="text-white/70">{time}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 bg-green-500/[0.08] border border-green-500/20 
              rounded-lg px-3 py-2.5">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shrink-0" />
              <span className="text-xs text-green-400 font-medium">24/7 Emergency Line Always Open</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row justify-between 
          items-center gap-3 text-xs text-navy-400">
          <span>© {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved. {LICENSE}</span>
          <span>Serving Washington DC · Maryland · Northern Virginia</span>
        </div>
      </div>
    </footer>
  )
}
