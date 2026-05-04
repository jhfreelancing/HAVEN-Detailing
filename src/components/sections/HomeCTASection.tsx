import AnimateIn from '@/components/ui/AnimateIn'
import Section from '@/components/ui/Section'
import { bookingLinks } from '@/config/bookingLinks'
import { siteSettings } from '@/config/siteSettings'
import { Phone } from 'lucide-react'
import Link from 'next/link'

export default function HomeCTASection() {
  return (
    <Section>
      <AnimateIn>
        <div className="relative rounded-sm border border-haven-border bg-haven-charcoal overflow-hidden p-10 md:p-16 text-center">
          {/* Background accent */}
          <div className="absolute inset-0 bg-gradient-radial from-haven-accent/5 via-transparent to-transparent" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-haven-accent/50 to-transparent" />

          <div className="relative z-10">
            <p className="section-label mb-5">Ready to Book?</p>
            <h2 className="cinzel text-3xl md:text-5xl text-haven-white mb-6 leading-snug">
              Your vehicle, detailed<br />where it sits.
            </h2>
            <p className="text-haven-silver text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Book online in minutes. We come to you, Monday through Saturday.
              Easy scheduling, transparent pricing, no surprises.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
              <a
                href={bookingLinks.general}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary py-4 px-10 text-base"
              >
                Book Now
              </a>
              <a
                href={bookingLinks.quote}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary py-4 px-8 text-base"
              >
                Request a Quote
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-haven-muted">
              <a href={`tel:${siteSettings.phone}`} className="flex items-center gap-1.5 hover:text-haven-silver transition-colors">
                <Phone size={13} />
                {siteSettings.phoneDisplay}
              </a>
              <span>·</span>
              <a href={`sms:${siteSettings.phone}`} className="hover:text-haven-silver transition-colors">
                Text Us
              </a>
              <span>·</span>
              <a href={`mailto:${siteSettings.email}`} className="hover:text-haven-silver transition-colors">
                {siteSettings.email}
              </a>
            </div>
          </div>
        </div>
      </AnimateIn>
    </Section>
  )
}
