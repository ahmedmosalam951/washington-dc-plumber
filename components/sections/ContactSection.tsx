'use client'

import { useState } from 'react'
import { Phone, MessageSquare, Mail, CheckCircle, Send, Loader2 } from 'lucide-react'
import { PHONE_HREF, PHONE_NUMBER, SMS_HREF, EMAIL, EMAIL_HREF, WHATSAPP_HREF } from '@/lib/data'
import FadeIn from '@/components/ui/FadeIn'
import SectionHeader from '@/components/ui/SectionHeader'

const contactMethods = [
  {
    icon: Phone,
    label: 'Call Us — 24/7',
    value: PHONE_NUMBER,
    href: PHONE_HREF,
    color: 'text-green-500',
    bg: 'bg-green-500/10',
  },
  {
    icon: MessageSquare,
    label: 'Text Us — Send Photos Too',
    value: PHONE_NUMBER,
    href: SMS_HREF,
    color: 'text-ocean',
    bg: 'bg-ocean/10',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: EMAIL,
    href: EMAIL_HREF,
    color: 'text-gold',
    bg: 'bg-gold/10',
  },
]

const serviceOptions = [
  'Emergency Plumbing',
  'Drain Cleaning',
  'Water Heater Repair',
  'Leak Detection',
  'Pipe Repair / Repiping',
  'Bathroom / Kitchen Plumbing',
  'Sewer Line Services',
  'Other',
]

interface FormData {
  name: string
  phone: string
  email: string
  service: string
  message: string
}

export default function ContactSection() {
  const [form, setForm] = useState<FormData>({
    name: '', phone: '', email: '', service: '', message: '',
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Partial<FormData>>({})

  const validate = (): boolean => {
    const e: Partial<FormData> = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.phone.trim()) e.phone = 'Phone number is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    // Simulate form submission (replace with real API call)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
    setForm({ name: '', phone: '', email: '', service: '', message: '' })
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const inputBase =
    'w-full px-4 py-3 border rounded-xl text-sm font-dm text-navy-900 bg-white ' +
    'transition-colors duration-200 outline-none focus:border-ocean focus:ring-2 ' +
    'focus:ring-ocean/10 placeholder:text-navy-300'

  return (
    <section
      id="contact"
      className="py-24 bg-navy-50"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Request a Free Quote"
          subtitle="Book online in 60 seconds or reach us directly. Emergency? Call now — we pick up 24/7."
          className="mb-12"
          id="contact-heading"
        />

        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12">
          {/* Left — Contact methods */}
          <FadeIn direction="left">
            <h3 className="font-syne text-lg font-bold text-navy-900 mb-1">
              Reach Us Any Way You Like
            </h3>
            <p className="text-sm text-navy-400 mb-6">
              We respond fast on all channels — usually within minutes.
            </p>

            <div className="flex flex-col gap-3 mb-8">
              {contactMethods.map(({ icon: Icon, label, value, href, color, bg }) => (
                <a key={label} href={href} className="contact-method">
                  <div className={`w-11 h-11 ${bg} rounded-xl flex items-center justify-center shrink-0`}>
                    <Icon size={18} className={color} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-navy-400">
                      {label}
                    </p>
                    <p className="text-sm font-semibold text-navy-900 truncate">{value}</p>
                  </div>
                </a>
              ))}

              {/* WhatsApp */}
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="contact-method">
                <div className="w-11 h-11 bg-green-500/10 rounded-xl flex items-center justify-center shrink-0">
                  <span className="text-lg">💬</span>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-navy-400">
                    WhatsApp — Chat &amp; Media
                  </p>
                  <p className="text-sm font-semibold text-navy-900">Start a WhatsApp Chat</p>
                </div>
              </a>
            </div>

            {/* Emergency block */}
            <div className="bg-red-50 border border-red-200 rounded-2xl p-5">
              <p className="font-syne font-bold text-red-700 text-sm mb-1">
                🚨 Plumbing Emergency?
              </p>
              <p className="text-xs text-red-600 mb-3 leading-relaxed">
                Don&apos;t wait — burst pipes, severe leaks, and flooding require immediate action.
              </p>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white 
                  text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors font-dm"
              >
                <Phone size={15} />
                Call Emergency Line Now
              </a>
            </div>
          </FadeIn>

          {/* Right — Form */}
          <FadeIn direction="right">
            <div className="bg-white border border-navy-100 rounded-3xl shadow-card p-8">
              <h3 className="font-syne text-xl font-bold text-navy-900 mb-1">
                Book Your Service
              </h3>
              <p className="text-sm text-navy-400 mb-7">
                Free estimates · No obligation · Same-day slots available
              </p>

              {submitted ? (
                <div className="flex flex-col items-center text-center py-8 gap-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle size={32} className="text-green-500" />
                  </div>
                  <div>
                    <p className="font-syne font-bold text-navy-900 text-lg mb-1">
                      Request Received!
                    </p>
                    <p className="text-sm text-navy-500">
                      We&apos;ll call you back within 30 minutes to confirm your booking.
                    </p>
                  </div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-ocean text-sm hover:underline font-medium"
                  >
                    Submit another request →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-navy-700 mb-1.5">
                        Your Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Smith"
                        className={`${inputBase} ${errors.name ? 'border-red-400' : 'border-navy-200'}`}
                        autoComplete="name"
                      />
                      {errors.name && (
                        <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-navy-700 mb-1.5">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="(202) 000-0000"
                        className={`${inputBase} ${errors.phone ? 'border-red-400' : 'border-navy-200'}`}
                        autoComplete="tel"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-navy-700 mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@email.com"
                        className={`${inputBase} border-navy-200`}
                        autoComplete="email"
                      />
                    </div>
                    <div>
                      <label htmlFor="service" className="block text-xs font-semibold text-navy-700 mb-1.5">
                        Service Needed
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className={`${inputBase} border-navy-200`}
                      >
                        <option value="">Select a service...</option>
                        {serviceOptions.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mb-6">
                    <label htmlFor="message" className="block text-xs font-semibold text-navy-700 mb-1.5">
                      Describe the Issue
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us what's happening and when you'd like someone to come out..."
                      className={`${inputBase} border-navy-200 resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2.5 
                      bg-gradient-to-r from-ocean to-ocean-light hover:from-ocean-dark hover:to-ocean 
                      text-white font-semibold py-3.5 rounded-xl text-[15px] transition-all duration-200 
                      hover:shadow-blue disabled:opacity-70 disabled:cursor-not-allowed font-dm"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={17} />
                        Send Booking Request
                      </>
                    )}
                  </button>

                  <p className="text-xs text-navy-400 text-center mt-3">
                    We&apos;ll respond within 30 minutes · No spam, ever
                  </p>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
