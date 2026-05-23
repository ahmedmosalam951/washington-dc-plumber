import { cn } from '@/lib/utils'
import FadeIn from './FadeIn'

interface SectionHeaderProps {
  eyebrow: string
  title: string
  subtitle?: string
  centered?: boolean
  light?: boolean
  className?: string
  id?: string
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  centered = false,
  light = false,
  className,
  id,
}: SectionHeaderProps) {
  return (
    <FadeIn className={cn(centered && 'text-center', className)}>
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 id={id} className={cn('section-title mt-1 mb-3', light && 'text-white')}>{title}</h2>
      {subtitle && (
        <p className={cn('section-sub', centered && 'mx-auto', light && 'text-navy-300')}>
          {subtitle}
        </p>
      )}
    </FadeIn>
  )
}
