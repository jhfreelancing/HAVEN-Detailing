'use client'

import { useEffect } from 'react'
import AnimateIn from '@/components/ui/AnimateIn'
import Section from '@/components/ui/Section'
import { bookingLinks } from '@/config/bookingLinks'
import { siteSettings } from '@/config/siteSettings'
import { Phone, Mail, Clock, Info } from 'lucide-react'
import Link from 'next/link'

export default function BookingPage() {
  useEffect(() => {
    // Load Calendly widget script
    const script = document.createElement('script')
    script.src = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    document.head.appendChild(script)
    return () => {
      document.head.removeChild(script)
    }
  }, [])

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-12 px-5 md:px-8 lg:px-12 bg-haven-graphite border-b border-haven-border">
        <div className="max-w-8xl mx-auto">
          <AnimateIn>
            <p className="section-label mb-4">Online Booking</p>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <h1 className="section-title mb-5">Book Your Appointment</h1>
          </AnimateIn>
          <AnimateIn delay={0.2}>
            <p className="section-subtitle max-w-2xl">
              Select a service and available time. A deposit secures your appointment and applies
              to your final total. You'll receive a confirmation and a day-before reminder.
            </p>
          </AnimateIn>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">

          {/* Left column — info */}
          <div className="lg:col-span-1 space-y-6">
            <AnimateIn>
              <div className="card-surface p-6">
                <h3 className="cinzel text-haven-white text-base mb-5">Before You Book</h3>
                <div className="flex flex-col gap-4 text-sm text-haven-silver">
                  <div className="flex items-start gap-3">
                    <Info size={14} className="text-haven-accent flex-shrink-0 mt-0.5" />
                    <p>Deposits secure your appointment and apply toward your final total. They are not an additional fee.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock size={14} className="text-haven-accent flex-shrink-0 mt-0.5" />
                    <p>Each appointment includes a 30-minute travel and setup buffer. Please ensure vehicle access during this window.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Info size={14} className="text-haven-accent flex-shrink-0 mt-0.5" />
                    <p>You will receive a booking confirmation immediately and a reminder the day before your appointment.</p>
                  </div>
                </div>
              </div>
            </AnimateIn>

            <AnimateIn delay={0.1}>
              <div className="card-surface p-6">
                <h3 className="cinzel text-haven-white text-base mb-5">Deposits</h3>
                <div className="flex flex-col gap-3">
                  {[
                    { label: 'Standard (wash / exterior)', amount: '$50' },
                    { label: 'Premium detail / full detail', amount: '$100' },
                    { label: 'Ceramic / boat / RV / aircraft', amount: '$250+' },
                  ].map((d) => (
                    <div key={d.label} className="flex items-center justify-between">
                      <span className="text-haven-silver text-xs">{d.label}</span>
                      <span className="text-haven-white text-sm font-medium">{d.amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateIn>

            <AnimateIn delay={0.15}>
              <div className="card-surface p-6">
                <h3 className="cinzel text-haven-white text-base mb-4">Hours</h3>
                <p className="text-haven-silver text-sm">{siteSettings.hours.weekdays}</p>
                <p className="text-haven-silver text-sm">{siteSettings.hours.weekend}</p>
              </div>
            </AnimateIn>

            <AnimateIn delay={0.2}>
              <div className="card-surface p-6">
                <h3 className="cinzel text-haven-white text-base mb-4">Contact</h3>
                <div className="flex flex-col gap-3">
                  <a href={`tel:${siteSettings.phone}`} className="flex items-center gap-2.5 text-haven-silver hover:text-haven-white transition-colors text-sm">
                    <Phone size={13} className="text-haven-accent" />
                    {siteSettings.phoneDisplay}
                  </a>
                  <a href={`sms:${siteSettings.phone}`} className="flex items-center gap-2.5 text-haven-silver hover:text-haven-white transition-colors text-sm">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-haven-accent"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                    Text Us
                  </a>
                  <a href={`mailto:${siteSettings.email}`} className="flex items-center gap-2.5 text-haven-silver hover:text-haven-white transition-colors text-sm">
                    <Mail size={13} className="text-haven-accent" />
                    {siteSettings.email}
                  </a>
                </div>
              </div>
            </AnimateIn>

            <AnimateIn delay={0.25}>
              <p className="text-haven-muted text-xs leading-relaxed">
                For quote-only services (paint correction, ceramic coatings, large RVs, boats, aircraft)
                use the <Link href="/contact" className="text-haven-accent hover:underline">Request a Quote</Link> form
                instead of booking directly.
              </p>
            </AnimateIn>
          </div>

          {/* Right column — Calendly embed */}
          <div className="lg:col-span-2">
            <AnimateIn delay={0.1}>
              <div className="card-surface overflow-hidden min-h-[700px]">
                {/*
                  CALENDLY EMBED
                  ─────────────
                  Replace the data-url below with your real Calendly link.
                  You can also use Cal.com by replacing this div with:
                  <cal-inline calLink="your-username/your-event" />

                  For Calendly:
                  1. Go to calendly.com > Event Types
                  2. Copy your scheduling link
                  3. Replace https://calendly.com/havendetailing below
                */}
                <div
                  className="calendly-inline-widget w-full"
                  data-url={`${bookingLinks.general}?hide_event_type_details=0&hide_gdpr_banner=1&background_color=1C1D20&text_color=F0F1F3&primary_color=4A6FA5`}
                  style={{ minWidth: '320px', height: '700px' }}
                />
              </div>
            </AnimateIn>
          </div>
        </div>
      </Section>
    </>
  )
}
