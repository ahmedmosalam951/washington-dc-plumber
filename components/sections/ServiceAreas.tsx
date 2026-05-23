import { MapPin, Phone } from 'lucide-react'
import { serviceAreas } from '@/lib/data'
import { PHONE_HREF, PHONE_NUMBER } from '@/lib/data'
import FadeIn from '@/components/ui/FadeIn'
import SectionHeader from '@/components/ui/SectionHeader'

export default function ServiceAreas() {
  return (
    <section
      id="areas"
      className="py-24 bg-navy-900"
      aria-labelledby="areas-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Content */}
          <FadeIn direction="left">
            <SectionHeader
              eyebrow="Where We Work"
              title="Serving the Greater DC Area"
              subtitle="Whether you're in the heart of DC or the surrounding suburbs, our team reaches you fast — typically within 45–60 minutes."
              light
              id="areas-heading"
            />

            {/* Area pills */}
            <div className="grid grid-cols-2 gap-3 mt-8">
              {serviceAreas.map((area) => (
                <div key={area} className="area-item">
                  <div className="w-2 h-2 bg-gold rounded-full shrink-0" />
                  <span className="text-sm text-white/80">{area}</span>
                </div>
              ))}
            </div>

            {/* Coverage note */}
            <p className="text-sm text-navy-300 mt-5">
              Not sure if we cover your area?{' '}
              <a
                href={PHONE_HREF}
                className="text-gold hover:text-gold-light transition-colors font-medium"
              >
                Give us a call — {PHONE_NUMBER}
              </a>
            </p>
          </FadeIn>

          {/* Right — Map visual */}
          <FadeIn direction="right">
            <div className="bg-white/[0.04] border border-white/[0.08] rounded-3xl 
              aspect-square flex items-center justify-center relative overflow-hidden">
              {/* Pulse rings */}
              {[80, 55, 30].map((size, i) => (
                <div
                  key={size}
                  className="absolute rounded-full border border-ocean/30"
                  style={{
                    width: `${size}%`,
                    paddingBottom: `${size}%`,
                    opacity: 0.3 + i * 0.2,
                  }}
                />
              ))}

              {/* Center dot */}
              <div className="w-4 h-4 bg-gold rounded-full animate-map-pulse relative z-10" />

              {/* Area pins */}
              {[
                { top: '22%', left: '40%', label: 'Georgetown' },
                { top: '55%', right: '20%', label: 'Arlington' },
                { bottom: '28%', left: '25%', label: 'Alexandria' },
                { top: '18%', right: '25%', label: 'Bethesda' },
              ].map(({ label, ...pos }) => (
                <div
                  key={label}
                  className="absolute flex items-center gap-1.5 bg-navy-800/90 border 
                    border-white/10 rounded-lg px-2.5 py-1.5 backdrop-blur-sm"
                  style={pos}
                >
                  <MapPin size={10} className="text-gold" />
                  <span className="text-[11px] text-white font-medium">{label}</span>
                </div>
              ))}

              {/* Label */}
              <div className="absolute bottom-5 left-0 right-0 text-center">
                <span className="text-xs text-navy-400">
                  📍 Washington, DC Coverage Zone
                </span>
              </div>

              {/* Call overlay button */}
              <a
                href={PHONE_HREF}
                className="absolute top-5 right-5 flex items-center gap-2 
                  bg-gold/90 hover:bg-gold text-white text-xs font-semibold px-3 py-2 
                  rounded-lg transition-colors font-dm"
              >
                <Phone size={12} />
                Call Now
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
