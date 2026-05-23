import { BadgeCheck } from 'lucide-react'
import { testimonials } from '@/lib/data'
import FadeIn from '@/components/ui/FadeIn'
import SectionHeader from '@/components/ui/SectionHeader'
import StarRating from '@/components/ui/StarRating'

export default function Testimonials() {
  return (
    <section
      id="reviews"
      className="py-24 bg-navy-50"
      aria-labelledby="reviews-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-12">
          <SectionHeader
            eyebrow="Customer Reviews"
            title="Trusted by Thousands of DC Residents"
            id="reviews-heading"
          />

          {/* Rating summary card */}
          <FadeIn direction="left" className="shrink-0">
            <div className="bg-white border border-navy-100 rounded-2xl shadow-card 
              px-6 py-4 flex items-center gap-4">
              <div className="font-syne text-4xl font-extrabold text-navy-900">4.9</div>
              <div>
                <StarRating rating={5} size={16} />
                <p className="text-xs text-navy-400 mt-1">Based on 300+ reviews</p>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Testimonial grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, index) => (
            <FadeIn key={t.id} delay={index * 0.07}>
              <article className="testimonial-card h-full flex flex-col">
                {/* Quote mark */}
                <div className="text-[36px] text-ocean/15 font-serif leading-none mb-1">"</div>

                {/* Stars */}
                <StarRating rating={t.rating} className="mb-3" />

                {/* Text */}
                <p className="text-sm text-navy-500 leading-relaxed italic flex-1 mb-5">
                  {t.text}
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-navy-100">
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-ocean to-ocean-light 
                    flex items-center justify-center text-white text-xs font-bold font-syne shrink-0">
                    {t.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-syne text-sm font-bold text-navy-900 truncate">{t.name}</p>
                    <p className="text-xs text-navy-400 truncate">{t.location}</p>
                  </div>
                  <div className="flex items-center gap-1 text-green-500 shrink-0">
                    <BadgeCheck size={14} />
                    <span className="text-[10px] font-medium">Verified</span>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        {/* Leave a review nudge */}
        <FadeIn className="mt-10 text-center">
          <p className="text-sm text-navy-400">
            Happy with our service?{' '}
            <a
              href="https://g.page/r/review"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ocean hover:text-ocean-light font-medium transition-colors"
            >
              Leave us a Google review →
            </a>
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
