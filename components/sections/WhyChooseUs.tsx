import { whyFeatures } from '@/lib/data'
import FadeIn from '@/components/ui/FadeIn'
import SectionHeader from '@/components/ui/SectionHeader'

export default function WhyChooseUs() {
  return (
    <section
      id="why"
      className="py-24 bg-navy-900"
      aria-labelledby="why-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-xl mx-auto text-center mb-14">
          <SectionHeader
            eyebrow="Why Choose Us"
            title="The Washington DC Plumber Difference"
            subtitle="We don't just fix pipes — we build long-term trust with every homeowner and business we serve."
            centered
            light
            id="why-heading"
          />
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {whyFeatures.map((feature, index) => (
            <FadeIn key={feature.title} delay={index * 0.07}>
              <article className="why-card">
                {/* Icon */}
                <div className="w-12 h-12 bg-gold/10 border border-gold/25 rounded-xl 
                  flex items-center justify-center text-xl mb-5">
                  {feature.icon}
                </div>

                <h3 className="font-syne text-base font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-navy-300 leading-relaxed">
                  {feature.description}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>

        {/* Bottom guarantee banner */}
        <FadeIn className="mt-12">
          <div className="bg-white/[0.04] border border-gold/20 rounded-2xl px-8 py-6 
            flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <p className="font-syne text-white font-bold text-lg">
                100% Satisfaction Guarantee
              </p>
              <p className="text-navy-300 text-sm mt-1">
                If you&apos;re not completely satisfied, we&apos;ll make it right — free of charge.
              </p>
            </div>
            <a
              href="tel:+12025550147"
              className="btn-gold shrink-0 whitespace-nowrap"
            >
              Call for a Free Quote
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
