import type { Metadata } from 'next'
import Section from '@/components/ui/Section'
import AnimateIn from '@/components/ui/AnimateIn'
import { membershipPricing, membershipCadences, vehicleClasses } from '@/config/pricing'
import { bookingLinks } from '@/config/bookingLinks'
import { formatPrice } from '@/lib/utils'
import { Check, X } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Membership Plans | HAVEN Detailing — Recurring Car Care in Greenville, SC',
  description:
    'Recurring mobile detailing memberships in Greenville, SC. Save 10–20% on regular maintenance with monthly, bi-monthly, or quarterly plans.',
}

const eligible = ['Maintenance Wash', 'Exterior Detail', 'Interior Detail', 'Full Detail']
const notEligible = [
  'Premium Reset Detail',
  'Luxury / Exotic Detail',
  'Paint correction & ceramic coatings',
  'RV Full Detail',
  'Boat Full Detail / Wax',
  'Aircraft services',
  'Add-ons',
  'Quote-only services',
]

export default function MembershipsPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 px-5 md:px-8 lg:px-12 bg-haven-graphite border-b border-haven-border">
        <div className="max-w-8xl mx-auto">
          <AnimateIn>
            <p className="section-label mb-4">Recurring Care</p>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <h1 className="section-title mb-5">Membership Plans</h1>
          </AnimateIn>
          <AnimateIn delay={0.2}>
            <p className="section-subtitle max-w-2xl">
              Consistent care protects your vehicle's value. Membership plans are for vehicles already
              in reasonable condition — not for discounted restoration work.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Eligibility */}
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <AnimateIn>
            <div className="card-surface p-6">
              <h3 className="cinzel text-haven-white text-base mb-5 pb-4 border-b border-haven-border">
                Eligible Services
              </h3>
              <div className="flex flex-col gap-3">
                {eligible.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <Check size={14} className="text-haven-accent flex-shrink-0" />
                    <span className="text-haven-silver text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <div className="card-surface p-6">
              <h3 className="cinzel text-haven-white text-base mb-5 pb-4 border-b border-haven-border">
                Not Eligible
              </h3>
              <div className="flex flex-col gap-3">
                {notEligible.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <X size={14} className="text-haven-muted flex-shrink-0" />
                    <span className="text-haven-muted text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimateIn>
        </div>

        <AnimateIn delay={0.2}>
          <div className="bg-haven-surface border border-haven-border rounded-sm p-5 text-sm text-haven-silver leading-relaxed">
            <strong className="text-haven-white">Note:</strong> Membership customers maintain the same vehicle
            on their chosen cadence. Skipped appointments may be rescheduled once but do not roll over
            indefinitely. Membership rates are locked at enrollment for your vehicle class.
          </div>
        </AnimateIn>
      </Section>

      {/* Pricing tables by cadence */}
      {Object.entries(membershipCadences).map(([cadenceKey, cadence], ci) => (
        <Section
          key={cadenceKey}
          id={cadenceKey}
          className={ci % 2 === 1 ? 'bg-haven-graphite/30' : ''}
        >
          <AnimateIn>
            <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
              <div>
                <p className="section-label mb-2">{cadence.description}</p>
                <h2 className="cinzel text-2xl text-haven-white">{cadence.label} — {cadence.discount}% Off</h2>
              </div>
              <a
                href={bookingLinks.membership}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Enroll — {cadence.label}
              </a>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.1}>
            <div className="card-surface overflow-hidden">
              <div className="pricing-table-scroll">
                <table className="w-full min-w-[540px]">
                  <thead>
                    <tr className="border-b border-haven-border bg-haven-surface/50">
                      <th className="px-5 py-3 text-left text-haven-muted text-xs font-medium tracking-wide">Service</th>
                      {Object.values(vehicleClasses).map((cls) => (
                        <th key={cls.label} className="px-5 py-3 text-left text-haven-muted text-xs font-medium tracking-wide">
                          {cls.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {membershipPricing.map((row) => (
                      <tr key={row.serviceId} className="border-b border-haven-border/50 last:border-0 hover:bg-haven-surface/30 transition-colors">
                        <td className="px-5 py-4 text-haven-silver text-sm">{row.serviceName}</td>
                        {(['small', 'medium', 'large', 'xl'] as const).map((cls) => (
                          <td key={cls} className="px-5 py-4 text-haven-white font-medium text-sm">
                            {formatPrice(row[cadenceKey as keyof typeof row][cls])}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </AnimateIn>
        </Section>
      ))}

      {/* CTA */}
      <Section narrow>
        <AnimateIn>
          <div className="card-surface p-8 text-center">
            <h3 className="cinzel text-haven-white text-xl mb-3">Start Your Membership</h3>
            <p className="text-haven-silver text-sm mb-6 max-w-md mx-auto">
              Enroll online and secure your first recurring appointment. Deposits apply to your first service.
            </p>
            <a href={bookingLinks.membership} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Enroll Now
            </a>
          </div>
        </AnimateIn>
      </Section>
    </>
  )
}
