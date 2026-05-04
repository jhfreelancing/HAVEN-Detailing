'use client';

import { MapPin, CheckCircle, Phone, MessageSquare } from 'lucide-react';
import AnimateIn from '@/components/ui/AnimateIn';
import Section from '@/components/ui/Section';
import BookingCTA from '@/components/ui/BookingCTA';
import { siteSettings } from '@/config/siteSettings';

const primaryAreas = [
  {
    name: 'Greenville',
    description: 'Downtown Greenville, North Main, Augusta Road, West End, and surrounding neighborhoods.',
    keywords: 'mobile detailing Greenville SC',
  },
  {
    name: 'Greer',
    description: 'Greer, Taylors, and the areas between Greenville and Spartanburg.',
    keywords: 'mobile detailing Greer SC',
  },
  {
    name: 'Mauldin',
    description: 'Mauldin, Berea, and surrounding south Greenville County areas.',
    keywords: 'mobile detailing Mauldin SC',
  },
  {
    name: 'Simpsonville',
    description: 'Simpsonville, Five Forks, and eastern Greenville County.',
    keywords: 'mobile detailing Simpsonville SC',
  },
  {
    name: 'Taylors',
    description: 'Taylors and the northeast Greenville area.',
    keywords: 'mobile detailing Taylors SC',
  },
  {
    name: 'Travelers Rest',
    description: 'Travelers Rest and the Greenville-Pickens corridor.',
    keywords: 'mobile detailing Travelers Rest SC',
  },
  {
    name: 'Easley',
    description: 'Easley, Powdersville, and the Pickens County border areas.',
    keywords: 'mobile detailing Easley SC',
  },
  {
    name: 'Five Forks',
    description: 'Five Forks and the Simpsonville-Mauldin growth corridor.',
    keywords: 'mobile detailing Five Forks SC',
  },
];

const faqs = [
  {
    q: 'Do you travel to my location?',
    a: 'Yes. HAVEN is fully mobile. We come to your home, office, or other preferred location anywhere in our service area.',
  },
  {
    q: 'Are you available in areas not listed?',
    a: 'We may be able to accommodate locations outside our standard service area for specialty or large-scale services. Contact us to discuss.',
  },
  {
    q: 'Is there a travel fee?',
    a: 'Standard service area locations are included in our pricing. Extended travel outside our primary area may be subject to a travel fee. We\'ll communicate this upfront.',
  },
  {
    q: 'What do I need to provide at my location?',
    a: 'Ideally, access to water and power is helpful for certain services, but we can discuss alternatives. You\'ll be asked about this when booking.',
  },
];

export default function ServiceAreaPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <Section className="bg-haven-black border-b border-haven-graphite/30">
        <div className="max-w-4xl mx-auto text-center py-16 md:py-20">
          <AnimateIn>
            <div className="inline-flex items-center gap-2 text-haven-accent text-sm tracking-[0.2em] uppercase font-medium mb-4">
              <MapPin className="w-4 h-4" />
              Service Area
            </div>
            <h1 className="font-cinzel text-4xl md:text-6xl font-bold text-haven-white mb-6">
              Serving Greenville, SC<br />
              <span className="text-haven-silver">& Upstate South Carolina</span>
            </h1>
            <p className="text-haven-silver/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
              HAVEN Detailing is a fully mobile service. We come to your home, office, or
              preferred location throughout the Greenville, SC metro area.
            </p>
          </AnimateIn>
        </div>
      </Section>

      {/* Map Placeholder */}
      <Section className="bg-haven-charcoal/20 py-0">
        <div className="max-w-6xl mx-auto">
          <div className="w-full h-72 md:h-96 bg-haven-graphite/40 rounded-2xl flex items-center justify-center border border-haven-graphite/50 relative overflow-hidden">
            {/* Real Google Maps embed goes here */}
            {/* Replace this div with: */}
            {/* <iframe src="https://www.google.com/maps/embed?..." className="w-full h-full" /> */}
            <div className="text-center">
              <MapPin className="w-10 h-10 text-haven-accent mx-auto mb-3 opacity-60" />
              <p className="text-haven-silver/60 text-sm">
                Google Maps embed — add your embed URL here
              </p>
              <p className="text-haven-silver/40 text-xs mt-1">
                Get embed code from Google Maps → Share → Embed a map
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Areas Grid */}
      <Section className="bg-haven-black">
        <div className="max-w-6xl mx-auto">
          <AnimateIn className="mb-10">
            <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-haven-white mb-3">
              Primary Service Areas
            </h2>
            <p className="text-haven-silver/70">
              We serve all of Greenville County and surrounding Upstate SC communities.
            </p>
          </AnimateIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {primaryAreas.map((area, i) => (
              <AnimateIn key={area.name} delay={i * 0.06}>
                <div className="card-surface rounded-xl p-5 border border-haven-graphite/50 hover:border-haven-accent/30 transition-colors duration-300 h-full">
                  <div className="flex items-start gap-3 mb-3">
                    <CheckCircle className="w-4 h-4 text-haven-accent mt-0.5 flex-shrink-0" />
                    <h3 className="font-semibold text-haven-white">{area.name}</h3>
                  </div>
                  <p className="text-haven-silver/60 text-sm leading-relaxed pl-7">{area.description}</p>
                </div>
              </AnimateIn>
            ))}
          </div>

          <AnimateIn className="mt-8">
            <div className="card-surface rounded-xl p-6 border border-haven-accent/20 bg-haven-accent/5">
              <p className="text-haven-silver/80 text-sm leading-relaxed">
                <span className="text-haven-white font-medium">Not sure if we cover your area?</span>{' '}
                Contact us and we'll let you know. We may be able to accommodate locations outside our standard
                service area for larger or specialty appointments.
              </p>
            </div>
          </AnimateIn>
        </div>
      </Section>

      {/* What to Expect */}
      <Section className="bg-haven-charcoal/20">
        <div className="max-w-4xl mx-auto">
          <AnimateIn className="text-center mb-10">
            <h2 className="font-cinzel text-3xl font-bold text-haven-white mb-3">
              What to Expect On-Site
            </h2>
            <p className="text-haven-silver/70">
              We work around your schedule and your space — not the other way around.
            </p>
          </AnimateIn>

          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                title: 'Home Appointments',
                desc: 'We can work in your driveway, garage, or carport. Just make sure the vehicle is accessible when we arrive. Water and power access is helpful when available.',
              },
              {
                title: 'Office or Work Appointments',
                desc: 'Park in a standard parking spot. We bring everything we need to complete your service while you work.',
              },
              {
                title: 'Large Vehicle Locations',
                desc: 'Boats, RVs, and large trucks should be accessible in a flat, open area. Let us know the location and setup when booking.',
              },
              {
                title: 'Fleet Services',
                desc: 'For fleet clients, we coordinate arrival times, service order, and vehicle access directly. Contact us for a fleet plan.',
              },
            ].map((item, i) => (
              <AnimateIn key={item.title} delay={i * 0.07}>
                <div className="card-surface rounded-xl p-6 border border-haven-graphite/50">
                  <h3 className="font-semibold text-haven-white mb-2">{item.title}</h3>
                  <p className="text-haven-silver/70 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="bg-haven-black">
        <div className="max-w-3xl mx-auto">
          <AnimateIn className="mb-8">
            <h2 className="font-cinzel text-3xl font-bold text-haven-white">Service Area FAQ</h2>
          </AnimateIn>
          <div className="space-y-4">
            {faqs.map((item, i) => (
              <AnimateIn key={i} delay={i * 0.07}>
                <div className="card-surface rounded-xl p-6 border border-haven-graphite/50">
                  <h3 className="font-semibold text-haven-white mb-2">{item.q}</h3>
                  <p className="text-haven-silver/70 text-sm leading-relaxed">{item.a}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section className="bg-haven-charcoal/20 border-t border-haven-graphite/30">
        <div className="max-w-2xl mx-auto text-center">
          <AnimateIn>
            <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-haven-white mb-4">
              Book Your Appointment
            </h2>
            <p className="text-haven-silver/70 mb-8">
              Available Monday–Saturday, 8:00 AM–6:00 PM throughout the Greenville, SC area.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <BookingCTA size="lg" />
              <a
                href={`tel:${siteSettings.phone}`}
                className="btn-secondary inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" /> Call Us
              </a>
              <a
                href={`sms:${siteSettings.phone}`}
                className="btn-secondary inline-flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" /> Text Us
              </a>
            </div>
          </AnimateIn>
        </div>
      </Section>
    </main>
  );
}
