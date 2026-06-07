import type React from "react"
import { CheckCircle } from "lucide-react"
import Link from "next/link"

interface FeatureCardProps {
  title: string
  description: string
  badge?: string
  speedBadge?: string
  protectionBadge?: string
  benefits: string[]
  ctaText?: string
  ctaLink?: string
  icon?: React.ReactNode
  className?: string
}

export function FeatureCard({
  title,
  description,
  badge,
  speedBadge,
  protectionBadge,
  benefits,
  ctaText,
  ctaLink,
  icon,
  className = "",
}: FeatureCardProps) {
  return (
    <div className={`bg-white/5 border border-white/10 rounded-3xl p-6 h-full ${className}`}>
      <div className="inline-flex items-center px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-200 text-sm font-medium mb-4">
        {icon && <div className="mr-2">{icon}</div>}
        {badge}
        {speedBadge && (
          <span className="ml-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold">{speedBadge}</span>
        )}
        {protectionBadge && (
          <span className="ml-4 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-bold">
            {protectionBadge}
          </span>
        )}
      </div>

      <h3 className="text-xl md:text-2xl font-bold text-zinc-100 mb-3">{title}</h3>
      <p className="text-zinc-400 mb-6 text-sm md:text-base">{description}</p>

      <div className="grid grid-cols-1 gap-3 mb-6">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex items-start">
            <CheckCircle className="h-5 w-5 text-violet-300 mr-2 flex-shrink-0 mt-0.5" />
            <span className="text-zinc-300 text-sm">{benefit}</span>
          </div>
        ))}
      </div>

      {ctaText && ctaLink && (
        <Link
          href={ctaLink}
          className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 text-sm font-semibold text-white transition hover:opacity-90"
        >
          {ctaText}
        </Link>
      )}
    </div>
  )
}
