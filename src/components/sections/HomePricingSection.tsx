import Link from 'next/link'
import AnimateIn from '@/components/ui/AnimateIn'
import Section from '@/components/ui/Section'
import { ArrowRight } from 'lucide-react'
import { bookingLinks } from '@/config/bookingLinks'

const homePricing = [
  {
    category: 'Auto Detailing',
    items: [
      { name: 'Maintenance Wash', from: 95 },
      { name: 'Exterior Detail', from: 150 },
      { name: 'Interior Detail', from: 175 },
      { name: 'Full Detail', from: 295 },
      { name: 'Premium Reset Detail', from: 450 },
      { name: 'Luxury / Exotic Detail', from: 650 },
    ],
    href: '/services',
  },
  {
    category: 'Paint Protection',
    items: [
      { name: 'Clay + Sealant', from: 125 },
      { name: '6-Month Ceramic Sealant', from: 175 },
      { name: '1-Step Paint Enhancement', from: 450 },
      { name: 'Paint Correction', from: 750 },
      { name: '2-Year Ceramic Coating', from: 950 },
      { name: '5-Year Ceramic Coating', from: 1500 },
    ],
    href: '/services#paint-protection',
  },
  {
    category: 'Specialty Vehicles',
    items: [
      { name: 'Work Trucks / Vans', from: 495 },
      { name: 'RV Exterior Wash', from: 300 },
      { name: 'RV Full Detail', from: 600 },
      { name: 'Boat Wash', from: 300 },
      { name: 'Full Boat Detail', from: 750 },
      { name: 'Aircraft Detailing', from: 1000 },
    ],
    href: '/specialty',
  },
]

export default function HomePricingSection() {
  return (
    <Section className="bg-haven-graphite/30">
      <div className="text-center mb-16">
        <AnimateIn>
          <p className="section-label mb-4">Transparent Pricing</p>
        </AnimateIn>
        <AnimateIn delay={0.1}>
          <h2 className="section-title mb-5">Services & Pricing</h2>
        </AnimateIn>
        <AnimateIn delay={0.2}>
          <p className="section-subtitle mx-auto">
            Pricing is shown by starting price for small vehicles. Full tables with pricing by vehicle
            class are available on the Services page.
          </p>
        </AnimateIn>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {homePricing.map((group, gi) => (
          <AnimateIn key={group.category} delay={gi * 0.1}>
            <div className="card-surface p-6 h-full flex flex-col">
              <h3 className="cinzel text-haven-white text-base tracking-wide mb-6 pb-4 border-b border-haven-border">
                {group.category}
              </h3>
              <div className="flex flex-col gap-3 flex-1">
                {group.items.map((item) => (
                  <div key={item.name} className="flex items-center justify-between gap-4">
                    <span className="text-haven-silver text-sm">{item.name}</span>
                    <span className="text-haven-light text-sm font-medium flex-shrink-0">
                      from ${item.from}
                    </span>
                  </div>
                ))}
              </div>
              <Link
                href={group.href}
                className="mt-6 pt-4 border-t border-haven-border flex items-center gap-1.5 text-haven-accent text-xs hover:text-haven-accent-light transition-colors"
              >
                Full pricing & vehicle classes
                <ArrowRight size={12} />
              </Link>
            </div>
          </AnimateIn>
        ))}
      </div>

      {/* Booking info note */}
      <AnimateIn delay={0.3}>
        <div className="text-center">
          <p className="text-haven-muted text-sm mb-6">
            Minimum mobile appointment: $150 · Deposits applied to final total · Pricing assumes standard vehicle condition
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={bookingLinks.general}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Book an Appointment
            </a>
            <Link href="/services" className="btn-secondary">
              Full Pricing Details
            </Link>
          </div>
        </div>
      </AnimateIn>
    </Section>
  )
}
