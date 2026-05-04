import AnimateIn from '@/components/ui/AnimateIn'
import Section from '@/components/ui/Section'
import { bookingLinks } from '@/config/bookingLinks'

export default function FoundingMonthSection() {
  return (
    <Section id="founding-month" className="bg-haven-charcoal border-y border-haven-border">
      <AnimateIn>
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-haven-accent mx-auto mb-8" />
          <p className="section-label mb-4">Limited Availability</p>
          <h2 className="cinzel text-3xl md:text-4xl text-haven-white mb-6 leading-snug">
            Founding Month Reservations
          </h2>
          <p className="text-haven-silver text-base leading-relaxed mb-4">
            Reserve your preferred appointment for HAVEN Detailing's launch month.
            Founding clients receive priority scheduling and preferred rates.
          </p>
          <p className="text-haven-muted text-sm mb-8">
            If the launch threshold is not reached, all reservation deposits will be refunded in full.
          </p>
          <a
            href={bookingLinks.general}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary py-4 px-10 text-base"
          >
            Reserve My Appointment
          </a>
        </div>
      </AnimateIn>
    </Section>
  )
}
