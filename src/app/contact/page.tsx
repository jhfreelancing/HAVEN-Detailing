import type { Metadata } from 'next'
import AnimateIn from '@/components/ui/AnimateIn'
import Section from '@/components/ui/Section'
import ContactForm from '@/components/sections/ContactForm'
import { siteSettings } from '@/config/siteSettings'
import { bookingLinks } from '@/config/bookingLinks'
import { Phone, Mail, Clock, MapPin } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact & Quote | HAVEN Detailing — Greenville, SC',
  description:
    'Contact HAVEN Detailing or request a quote for mobile detailing in Greenville, SC. Specialty vehicles, fleet, boats, RVs, and paint correction quotes welcome.',
}

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 px-5 md:px-8 lg:px-12 bg-haven-graphite border-b border-haven-border">
        <div className="max-w-8xl mx-auto">
          <AnimateIn>
            <p className="section-label mb-4">Get in Touch</p>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <h1 className="section-title mb-5">Contact & Quote Request</h1>
          </AnimateIn>
          <AnimateIn delay={0.2}>
            <p className="section-subtitle max-w-2xl">
              For general questions or to request a quote for specialty, paint correction, or multi-day
              services, fill out the form below. For standard services, booking online is the fastest option.
            </p>
          </AnimateIn>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">

          {/* Contact info */}
          <div className="space-y-5">
            <AnimateIn>
              <div className="card-surface p-6">
                <h3 className="cinzel text-haven-white text-base mb-5">Contact</h3>
                <div className="flex flex-col gap-4">
                  <a href={`tel:${siteSettings.phone}`} className="flex items-center gap-3 text-haven-silver hover:text-haven-white transition-colors text-sm">
                    <Phone size={14} className="text-haven-accent flex-shrink-0" />
                    {siteSettings.phoneDisplay}
                  </a>
                  <a href={`sms:${siteSettings.phone}`} className="flex items-center gap-3 text-haven-silver hover:text-haven-white transition-colors text-sm">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-haven-accent flex-shrink-0"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                    Text Us
                  </a>
                  <a href={`mailto:${siteSettings.email}`} className="flex items-center gap-3 text-haven-silver hover:text-haven-white transition-colors text-sm">
                    <Mail size={14} className="text-haven-accent flex-shrink-0" />
                    {siteSettings.email}
                  </a>
                  <div className="flex items-start gap-3 text-haven-silver text-sm">
                    <MapPin size={14} className="text-haven-accent flex-shrink-0 mt-0.5" />
                    <span>Mobile service — Greenville, SC & Upstate SC</span>
                  </div>
                  <div className="flex items-start gap-3 text-haven-silver text-sm">
                    <Clock size={14} className="text-haven-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <div>{siteSettings.hours.weekdays}</div>
                      <div>{siteSettings.hours.weekend}</div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimateIn>

            <AnimateIn delay={0.1}>
              <div className="card-surface p-6">
                <h3 className="cinzel text-haven-white text-base mb-4">Book Online</h3>
                <p className="text-haven-silver text-sm mb-4">
                  For standard auto detailing services, booking online is faster.
                </p>
                <a href={bookingLinks.general} target="_blank" rel="noopener noreferrer" className="btn-primary w-full justify-center text-sm">
                  Book an Appointment
                </a>
              </div>
            </AnimateIn>

            <AnimateIn delay={0.15}>
              <p className="text-haven-muted text-xs leading-relaxed px-1">
                Quotes for paint correction, ceramic coatings, boats over 30 ft, RVs over 45 ft, aircraft,
                and severely neglected vehicles require photos or inspection before pricing is confirmed.
              </p>
            </AnimateIn>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <AnimateIn delay={0.1}>
              <ContactForm />
            </AnimateIn>
          </div>
        </div>
      </Section>
    </>
  )
}
