import { ArrowRight } from 'lucide-react'
import { services } from '@/lib/data'
import FadeIn from '@/components/ui/FadeIn'
import SectionHeader from '@/components/ui/SectionHeader'

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 bg-navy-50"
      aria-labelledby="services-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          eyebrow="What We Do"
          title="Complete Plumbing Services"
          subtitle="From minor repairs to major installations, we deliver expert solutions for residential and commercial properties across Washington DC."
          id="services-heading"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {services.map((service, index) => (
            <FadeIn key={service.id} delay={index * 0.07} className="h-full">
              <article className="service-card h-full">
                {/* Icon */}
                <div className="w-14 h-14 bg-gradient-to-br from-ocean/10 to-gold/[0.08] 
                  rounded-2xl flex items-center justify-center text-2xl mb-5 
                  border border-ocean/10">
                  {service.icon}
                </div>

                <h3 className="font-syne text-[17px] font-bold text-navy-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-navy-500 leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Tag */}
                <div className="flex items-center gap-1.5 text-ocean font-medium text-xs mt-auto">
                  <ArrowRight size={13} />
                  {service.tag}
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        {/* CTA strip */}
        <FadeIn className="mt-12 text-center">
          <p className="text-navy-500 text-sm mb-4">
            Not sure what you need? Call us — we&apos;ll diagnose it for free.
          </p>
          <a
            href="tel:+12025550147"
            className="btn-gold inline-flex"
          >
            Get a Free Estimate
          </a>
        </FadeIn>
      </div>
    </section>
  )
}
