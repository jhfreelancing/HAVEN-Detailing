'use client';

import AnimateIn from '@/components/ui/AnimateIn';
import Section from '@/components/ui/Section';
import BookingCTA from '@/components/ui/BookingCTA';
import { siteSettings } from '@/config/siteSettings';

const policies = [
  {
    id: 'deposits',
    title: 'Deposits & Payment',
    content: [
      'All appointments require a deposit at the time of booking. Deposits are applied toward your final service total.',
      `Standard appointments: $${siteSettings.booking.depositStandard} deposit`,
      `Premium detail appointments: $${siteSettings.booking.depositPremium} deposit`,
      `Ceramic, boat, RV, and aircraft appointments: $${siteSettings.booking.depositSpecialty}+ deposit`,
      'Quote-only services may require a custom deposit or manual confirmation.',
      'Payment in full is due at the time of service completion. HAVEN accepts all major payment methods through Stripe.',
      'Deposits are non-refundable for same-day cancellations (see Cancellation Policy).',
    ],
  },
  {
    id: 'cancellation',
    title: 'Cancellation & Rescheduling',
    content: [
      'We understand that schedules change. Here\'s how we handle cancellations and rescheduling:',
      'Rescheduling with at least 24 hours\' notice: Your deposit is transferred to the new appointment.',
      'Cancellation with at least 24 hours\' notice: Deposit may be retained as a credit for a future booking.',
      'Same-day cancellations (less than 24 hours): Deposits may be forfeited.',
      'No-shows without notice: Deposits are forfeited.',
      'To reschedule, use the rescheduling link in your booking confirmation email.',
    ],
  },
  {
    id: 'weather',
    title: 'Weather Policy',
    content: [
      'HAVEN provides mobile detailing outdoors in most weather conditions. However, certain services — particularly paint correction, ceramic coatings, and interior-focused work — require controlled conditions.',
      'If weather conditions are unsafe or would compromise service quality, HAVEN may contact you to reschedule.',
      'Weather-related rescheduling will be handled professionally with no deposit penalty.',
      'For heavily exterior-focused services, light overcast conditions are often preferable to direct sunlight.',
    ],
  },
  {
    id: 'vehicle-condition',
    title: 'Vehicle Condition',
    content: [
      'Our pricing is based on standard vehicle condition. Severe-condition vehicles may require add-on services or price adjustment before work begins.',
      'Conditions that may require add-ons or adjusted pricing include: excessive pet hair, heavy staining, odor or smoke damage, mold or mildew, biohazard materials, excessive trash, and vehicles that have not been maintained in an extended period.',
      'HAVEN will communicate any pricing adjustments clearly before beginning service.',
      'For quote-only services, pricing is not final until a review or photos have been assessed.',
    ],
  },
  {
    id: 'access',
    title: 'Vehicle Access & Location',
    content: [
      'The vehicle must be accessible and available for the full service duration at the time of your appointment.',
      'Please remove personal valuables from the vehicle before your appointment.',
      'Water and power access at or near the vehicle is helpful and may be required for certain services. You\'ll be asked about availability when booking.',
      'Gate codes, building access requirements, or unusual location details should be noted when booking.',
    ],
  },
  {
    id: 'membership',
    title: 'Membership Terms',
    content: [
      'Membership pricing applies only to eligible repeat-cleaning services: Maintenance Wash, Exterior Detail, Interior Detail, and Full Detail.',
      'Membership discounts do not apply to add-ons, paint correction, ceramic coatings, oxidation restoration, boat or RV full details, aircraft services, or quote-only services.',
      'Membership is associated with a specific vehicle. If the primary vehicle changes, please contact us to update your plan.',
      'Missed appointments may be rescheduled once without penalty, but do not carry over indefinitely.',
      'Membership pricing assumes the vehicle is maintained in ongoing good condition, not for initial restoration of a neglected vehicle.',
      'HAVEN reserves the right to adjust membership terms with reasonable notice.',
    ],
  },
  {
    id: 'quotes',
    title: 'Quote-Only Services',
    content: [
      'Certain services require a quote before booking: paint correction, ceramic coatings, oxidation restoration, full boat detail, full RV detail, semi cab detail, and aircraft services.',
      'Quote prices are estimates based on photos, vehicle information, and condition assessment.',
      'Final pricing may vary based on actual condition discovered during service.',
      'Quote-only services will be confirmed in writing before any deposit is charged.',
    ],
  },
  {
    id: 'satisfaction',
    title: 'Service Quality',
    content: [
      'HAVEN is committed to professional-quality results on every appointment.',
      'If you have a concern about any service outcome, contact us within 24 hours of your appointment.',
      'We stand behind our work and will work with you to address any legitimate service concern.',
      'HAVEN is not responsible for pre-existing damage, defects, or conditions that were present before service began.',
    ],
  },
];

export default function PoliciesPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <Section className="bg-haven-black border-b border-haven-graphite/30">
        <div className="max-w-4xl mx-auto text-center py-16 md:py-20">
          <AnimateIn>
            <span className="text-haven-accent text-sm tracking-[0.2em] uppercase font-medium mb-4 block">
              Policies
            </span>
            <h1 className="font-cinzel text-4xl md:text-5xl font-bold text-haven-white mb-6">
              Policies & Terms
            </h1>
            <p className="text-haven-silver/80 text-lg leading-relaxed max-w-xl mx-auto">
              HAVEN operates with full transparency. Here's how our policies work so there are
              never any surprises.
            </p>
          </AnimateIn>
        </div>
      </Section>

      {/* Quick Nav */}
      <Section className="bg-haven-charcoal/20 py-6">
        <div className="max-w-4xl mx-auto">
          <AnimateIn>
            <div className="flex flex-wrap gap-3">
              {policies.map((p) => (
                <a
                  key={p.id}
                  href={`#${p.id}`}
                  className="px-4 py-2 rounded-full bg-haven-graphite/50 border border-haven-graphite text-haven-silver text-sm hover:border-haven-accent/50 hover:text-haven-white transition-colors"
                >
                  {p.title}
                </a>
              ))}
            </div>
          </AnimateIn>
        </div>
      </Section>

      {/* Policies */}
      <Section className="bg-haven-black">
        <div className="max-w-3xl mx-auto space-y-12">
          {policies.map((policy, i) => (
            <AnimateIn key={policy.id} delay={i * 0.04}>
              <div id={policy.id} className="scroll-mt-28">
                <h2 className="font-cinzel text-xl font-bold text-haven-white mb-5 pb-3 border-b border-haven-graphite/50">
                  {policy.title}
                </h2>
                <ul className="space-y-3">
                  {policy.content.map((item, j) => (
                    <li key={j} className="flex gap-3 text-haven-silver/80 text-sm leading-relaxed">
                      <span className="text-haven-accent mt-1 flex-shrink-0">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateIn>
          ))}
        </div>
      </Section>

      {/* Last Updated */}
      <Section className="bg-haven-charcoal/20 py-8">
        <div className="max-w-3xl mx-auto">
          <AnimateIn>
            <div className="card-surface rounded-xl p-6 border border-haven-graphite/50">
              <p className="text-haven-silver/60 text-sm">
                <span className="text-haven-silver font-medium">Last updated:</span>{' '}
                {/* Update this date when policies change */}
                {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
              </p>
              <p className="text-haven-silver/50 text-xs mt-2">
                Questions about our policies? Contact us at{' '}
                <a href={`mailto:${siteSettings.email}`} className="text-haven-accent hover:underline">
                  {siteSettings.email}
                </a>
              </p>
            </div>
          </AnimateIn>
        </div>
      </Section>

      {/* CTA */}
      <Section className="bg-haven-black border-t border-haven-graphite/30">
        <div className="max-w-2xl mx-auto text-center">
          <AnimateIn>
            <h2 className="font-cinzel text-2xl md:text-3xl font-bold text-haven-white mb-4">
              Ready to Book?
            </h2>
            <p className="text-haven-silver/70 mb-8 text-sm">
              Transparent pricing. Professional service. Easy scheduling.
            </p>
            <BookingCTA />
          </AnimateIn>
        </div>
      </Section>
    </main>
  );
}
