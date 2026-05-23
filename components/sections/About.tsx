import { CheckCircle2, Award } from 'lucide-react'
import { stats } from '@/lib/data'
import FadeIn from '@/components/ui/FadeIn'
import SectionHeader from '@/components/ui/SectionHeader'

const badges = [
  '🏅 DC Licensed',
  '🛡️ $2M Insured',
  '✔ Background Checked',
  '🔧 Master Plumbers',
]

const highlights = [
  'Over 5,000 residential and commercial jobs completed across DC',
  'Background-checked, uniformed technicians on every visit',
  'Flat-rate pricing with no hidden fees or surprise charges',
  'Up to 1-year warranty on all completed work',
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-white" aria-labelledby="about-heading">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <FadeIn direction="left">
            <div className="relative">
              {/* Main visual block */}
              <div className="bg-gradient-to-br from-navy-800 to-navy-700 rounded-3xl 
                aspect-[4/4.5] flex items-center justify-center border border-white/[0.06] 
                relative overflow-hidden">
                {/* Background pattern */}
                <div className="absolute inset-0 bg-grid opacity-40" />
                <div className="relative z-10 text-center px-8">
                  <div className="text-7xl mb-4 animate-float">🏗️</div>
                  <p className="font-syne text-white font-bold text-lg">Expert Craft</p>
                  <p className="text-navy-300 text-sm mt-1">Since 2009</p>
                </div>

                {/* Corner accent */}
                <div className="absolute bottom-0 left-0 right-0 h-32 
                  bg-gradient-to-t from-ocean/30 to-transparent pointer-events-none" />
              </div>

              {/* Floating credential card */}
              <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl shadow-card 
                border border-navy-100 px-5 py-4 flex items-center gap-3">
                <div className="w-11 h-11 bg-gradient-to-br from-ocean to-ocean-light rounded-xl 
                  flex items-center justify-center shrink-0">
                  <Award size={20} className="text-white" />
                </div>
                <div>
                  <p className="font-syne font-bold text-navy-900 text-sm leading-tight">
                    Fully Licensed & Insured
                  </p>
                  <p className="text-xs text-navy-400 mt-0.5">DC License #PLB-2024-0892</p>
                </div>
              </div>

              {/* Top left accent */}
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-gold/10 rounded-2xl 
                border border-gold/20 flex items-center justify-center">
                <span className="text-2xl">⭐</span>
              </div>
            </div>
          </FadeIn>

          {/* Content */}
          <FadeIn direction="right">
            <div>
              <SectionHeader
                eyebrow="About Us"
                title="DC's Premier Plumbing Team Since 2009"
              />

              <div className="space-y-4 mt-6 mb-7">
                <p className="text-[15px] text-navy-500 leading-[1.8]">
                  Founded right here in Washington DC, we&apos;ve spent over 15 years building our
                  reputation on one simple promise: show up on time, do the work right, and treat
                  every home like our own.
                </p>
                <p className="text-[15px] text-navy-500 leading-[1.8]">
                  Our team of certified, background-checked plumbers brings decades of combined
                  experience to every job — from Capitol Hill condos to Bethesda family homes.
                </p>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-7">
                {badges.map((badge) => (
                  <span
                    key={badge}
                    className="px-3.5 py-1.5 bg-ocean/[0.07] border border-ocean/15 
                      rounded-full text-sm text-ocean font-medium"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              {/* Highlights */}
              <div className="space-y-3 mb-8">
                {highlights.map((h) => (
                  <div key={h} className="flex items-start gap-3">
                    <CheckCircle2 size={17} className="text-green-500 mt-0.5 shrink-0" />
                    <span className="text-sm text-navy-600">{h}</span>
                  </div>
                ))}
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {stats.map(({ num, label }) => (
                  <div
                    key={label}
                    className="bg-navy-50 rounded-2xl p-4 text-center"
                  >
                    <div className="font-syne text-2xl font-extrabold text-navy-900 
                      [&>em]:text-gold [&>em]:not-italic"
                      dangerouslySetInnerHTML={{ __html: num.replace(/(\+|★|\/7)/, '<em>$1</em>') }}
                    />
                    <p className="text-xs text-navy-400 mt-1">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
