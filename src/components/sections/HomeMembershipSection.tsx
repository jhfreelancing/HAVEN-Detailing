import Link from 'next/link'
import AnimateIn from '@/components/ui/AnimateIn'
import Section from '@/components/ui/Section'
import { Check, ArrowRight } from 'lucide-react'
import { bookingLinks } from '@/config/bookingLinks'

const cadences = [
  {
    title: 'Monthly',
    discount: '20% off',
    description: 'Stay in a constant cycle of clean. Best for daily drivers and vehicles in regular use.',
    perks: ['Priority scheduling', 'Same vehicle & location', 'Easy rescheduling'],
  },
  {
    title: 'Every 2 Months',
    discount: '15% off',
    description: 'Ideal for vehicles that accumulate moderate wear and benefit from bi-monthly upkeep.',
    perks: ['Flexible cadence', 'Priority scheduling', 'Membership rate locked in'],
    featured: true,
  },
  {
    title: 'Every 3 Months',
    discount: '10% off',
    description: 'Seasonal maintenance at a discounted rate for vehicles that see light regular use.',
    perks: ['Quarterly detail', 'Priority scheduling', 'Simple recurring schedule'],
  },
]

export default function HomeMembershipSection() {
  return (
    <Section>
      <div className="text-center mb-16">
        <AnimateIn>
          <p className="section-label mb-4">Recurring Care</p>
        </AnimateIn>
        <AnimateIn delay={0.1}>
          <h2 className="section-title mb-5">Membership Plans</h2>
        </AnimateIn>
        <AnimateIn delay={0.2}>
          <p className="section-subtitle mx-auto">
            Protect your vehicle's value with consistent care. Membership plans are designed for
            vehicles already in reasonable condition — not as a discount on restoration work.
          </p>
        </AnimateIn>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
        {cadences.map((plan, i) => (
          <AnimateIn key={plan.title} delay={i * 0.1}>
            <div className={`relative p-6 md:p-8 h-full flex flex-col rounded-sm border transition-all duration-300 ${
              plan.featured
                ? 'bg-haven-surface border-haven-accent/40 shadow-lg shadow-haven-accent/5'
                : 'bg-haven-charcoal border-haven-border hover:border-haven-steel'
            }`}>
              {plan.featured && (
                <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-haven-accent to-transparent" />
              )}
              <div className="mb-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="cinzel text-haven-white text-lg">{plan.title}</h3>
                  <span className="text-haven-accent text-sm font-medium flex-shrink-0 bg-haven-accent/10 px-3 py-1 rounded-sm">
                    {plan.discount}
                  </span>
                </div>
                <p className="text-haven-silver text-sm leading-relaxed">{plan.description}</p>
              </div>

              <div className="flex flex-col gap-2 mb-8 flex-1">
                {plan.perks.map((perk) => (
                  <div key={perk} className="flex items-center gap-2.5">
                    <Check size={13} className="text-haven-accent flex-shrink-0" />
                    <span className="text-haven-silver text-sm">{perk}</span>
                  </div>
                ))}
              </div>

              <a
                href={bookingLinks.membership}
                target="_blank"
                rel="noopener noreferrer"
                className={plan.featured ? 'btn-primary w-full justify-center' : 'btn-secondary w-full justify-center'}
              >
                Enroll
              </a>
            </div>
          </AnimateIn>
        ))}
      </div>

      <AnimateIn delay={0.4}>
        <div className="text-center">
          <p className="text-haven-muted text-xs mb-4">
            Membership applies to Maintenance Wash, Exterior Detail, Interior Detail, and Full Detail only.
            Discounts do not apply to add-ons, paint correction, coatings, or specialty services.
          </p>
          <Link href="/memberships" className="inline-flex items-center gap-1.5 text-haven-accent text-sm hover:text-haven-accent-light transition-colors">
            View full membership pricing
            <ArrowRight size={13} />
          </Link>
        </div>
      </AnimateIn>
    </Section>
  )
}
