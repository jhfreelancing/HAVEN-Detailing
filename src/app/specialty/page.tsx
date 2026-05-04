import type { Metadata } from 'next'
import Section from '@/components/ui/Section'
import AnimateIn from '@/components/ui/AnimateIn'
import {
  fleetServices,
  rvServices,
  boatServices,
  aircraftServices,
} from '@/config/pricing'
import { bookingLinks } from '@/config/bookingLinks'
import { formatPrice } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Specialty Vehicle Detailing | HAVEN — Greenville, SC',
  description:
    'Specialty mobile detailing in Greenville, SC for work trucks, fleet vehicles, RVs, boats, and aircraft. Professional service for every vehicle type.',
}

export default function SpecialtyPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 px-5 md:px-8 lg:px-12 bg-haven-graphite border-b border-haven-border">
        <div className="max-w-8xl mx-auto">
          <AnimateIn>
            <p className="section-label mb-4">Beyond the Car</p>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <h1 className="section-title mb-5">Specialty Vehicles</h1>
          </AnimateIn>
          <AnimateIn delay={0.2}>
            <p className="section-subtitle max-w-2xl">
              HAVEN Detailing serves work trucks, fleet vehicles, RVs, boats, and aircraft throughout
              Greenville and Upstate South Carolina.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Fleet */}
      <Section id="fleet">
        <AnimateIn>
          <h2 className="cinzel text-2xl text-haven-white mb-2">Work Trucks & Fleet</h2>
          <p className="text-haven-silver text-sm mb-8 max-w-2xl">
            Regular fleet maintenance keeps your vehicles looking professional and your business
            running cleanly. Membership-eligible services are noted below.
          </p>
        </AnimateIn>

        <div className="space-y-5">
          {fleetServices.map((service, i) => (
            <AnimateIn key={service.id} delay={i * 0.06}>
              <div className="card-surface overflow-hidden">
                <div className="p-5 md:p-6 border-b border-haven-border flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                      <h3 className="cinzel text-haven-white text-base">{service.name}</h3>
                      {service.membershipEligible && (
                        <span className="text-[10px] font-medium tracking-wider text-haven-accent bg-haven-accent/10 px-2 py-0.5 rounded-sm uppercase">
                          Membership Eligible
                        </span>
                      )}
                      {service.quoteOnly && (
                        <span className="text-[10px] font-medium tracking-wider text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-sm uppercase">
                          Quote Required
                        </span>
                      )}
                    </div>
                    <p className="text-haven-silver text-sm">{service.description}</p>
                  </div>
                  <a
                    href={service.quoteOnly ? bookingLinks.quote : bookingLinks.general}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={service.quoteOnly ? 'btn-secondary flex-shrink-0 text-sm' : 'btn-primary flex-shrink-0 text-sm'}
                  >
                    {service.quoteOnly ? 'Request Quote' : 'Book Now'}
                  </a>
                </div>
                <div className="pricing-table-scroll">
                  <table className="w-full min-w-[500px]">
                    <thead>
                      <tr className="border-b border-haven-border">
                        <th className="px-5 py-3 text-left text-haven-muted text-xs font-medium tracking-wide">One-Time</th>
                        {service.monthly !== undefined && (
                          <th className="px-5 py-3 text-left text-haven-muted text-xs font-medium tracking-wide">Monthly (20% off)</th>
                        )}
                        {service.bimonthly !== undefined && (
                          <th className="px-5 py-3 text-left text-haven-muted text-xs font-medium tracking-wide">Every 2 Mo (15% off)</th>
                        )}
                        {service.quarterly !== undefined && (
                          <th className="px-5 py-3 text-left text-haven-muted text-xs font-medium tracking-wide">Every 3 Mo (10% off)</th>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="px-5 py-4 text-haven-white font-medium">{formatPrice(service.oneTime)}</td>
                        {service.monthly !== undefined && <td className="px-5 py-4 text-haven-white font-medium">{formatPrice(service.monthly)}</td>}
                        {service.bimonthly !== undefined && <td className="px-5 py-4 text-haven-white font-medium">{formatPrice(service.bimonthly)}</td>}
                        {service.quarterly !== undefined && <td className="px-5 py-4 text-haven-white font-medium">{formatPrice(service.quarterly)}</td>}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </Section>

      {/* RV */}
      <Section id="rv" className="bg-haven-graphite/30">
        <AnimateIn>
          <h2 className="cinzel text-2xl text-haven-white mb-2">RV Detailing</h2>
          <p className="text-haven-silver text-sm mb-8 max-w-2xl">
            Professional detailing for motorhomes, fifth wheels, and travel trailers.
            Pricing is by vehicle length.
          </p>
        </AnimateIn>

        {rvServices.map((service, i) => (
          <AnimateIn key={service.id} delay={i * 0.1} className="mb-5">
            <div className="card-surface overflow-hidden">
              <div className="p-5 md:p-6 border-b border-haven-border flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                    <h3 className="cinzel text-haven-white text-base">{service.name}</h3>
                    {service.membershipEligible && (
                      <span className="text-[10px] font-medium tracking-wider text-haven-accent bg-haven-accent/10 px-2 py-0.5 rounded-sm uppercase">
                        Membership Eligible
                      </span>
                    )}
                    {!service.membershipEligible && (
                      <span className="text-[10px] font-medium tracking-wider text-haven-muted bg-haven-surface px-2 py-0.5 rounded-sm uppercase">
                        Not membership eligible
                      </span>
                    )}
                  </div>
                  <p className="text-haven-silver text-sm">{service.description}</p>
                </div>
                <a
                  href={bookingLinks.general}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-shrink-0 text-sm"
                >
                  Book Now
                </a>
              </div>
              <div className="pricing-table-scroll">
                <table className="w-full min-w-[540px]">
                  <thead>
                    <tr className="border-b border-haven-border">
                      <th className="px-5 py-3 text-left text-haven-muted text-xs font-medium tracking-wide">Up to 25 ft</th>
                      <th className="px-5 py-3 text-left text-haven-muted text-xs font-medium tracking-wide">26–35 ft</th>
                      <th className="px-5 py-3 text-left text-haven-muted text-xs font-medium tracking-wide">36–45 ft</th>
                      <th className="px-5 py-3 text-left text-haven-muted text-xs font-medium tracking-wide">46+ ft</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-haven-border/50">
                      <td className="px-5 py-3.5 text-haven-white font-medium text-sm">{service.upTo25ft === 'Quote' ? 'Quote' : formatPrice(service.upTo25ft as number)}</td>
                      <td className="px-5 py-3.5 text-haven-white font-medium text-sm">{service.ft26to35 === 'Quote' ? 'Quote' : formatPrice(service.ft26to35 as number)}</td>
                      <td className="px-5 py-3.5 text-haven-white font-medium text-sm">{service.ft36to45 === 'Quote' ? 'Quote' : formatPrice(service.ft36to45 as number)}</td>
                      <td className="px-5 py-3.5 text-haven-accent text-sm font-medium">Quote</td>
                    </tr>
                    {service.membershipEligible && service.monthlyUpTo25 && (
                      <tr>
                        <td className="px-5 py-2.5 text-haven-silver text-xs">Monthly: {formatPrice(service.monthlyUpTo25)}</td>
                        <td className="px-5 py-2.5 text-haven-silver text-xs">Monthly: {service.monthlyFt26to35 ? formatPrice(service.monthlyFt26to35) : '—'}</td>
                        <td className="px-5 py-2.5 text-haven-silver text-xs">Monthly: {service.monthlyFt36to45 ? formatPrice(service.monthlyFt36to45) : '—'}</td>
                        <td className="px-5 py-2.5 text-haven-silver text-xs">Quote</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </AnimateIn>
        ))}
      </Section>

      {/* Boats */}
      <Section id="boats">
        <AnimateIn>
          <h2 className="cinzel text-2xl text-haven-white mb-2">Boat Detailing</h2>
          <p className="text-haven-silver text-sm mb-8 max-w-2xl">
            Hull washing, full detail, oxidation restoration, and ceramic coating for boats up to 40+ feet.
            We come to your marina or storage facility.
          </p>
        </AnimateIn>

        {boatServices.map((service, i) => (
          <AnimateIn key={service.id} delay={i * 0.1} className="mb-5">
            <div className="card-surface overflow-hidden">
              <div className="p-5 md:p-6 border-b border-haven-border flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                    <h3 className="cinzel text-haven-white text-base">{service.name}</h3>
                    {service.membershipEligible && (
                      <span className="text-[10px] font-medium tracking-wider text-haven-accent bg-haven-accent/10 px-2 py-0.5 rounded-sm uppercase">
                        Membership Eligible
                      </span>
                    )}
                  </div>
                  <p className="text-haven-silver text-sm">{service.description}</p>
                </div>
                <a
                  href={bookingLinks.general}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-shrink-0 text-sm"
                >
                  Book Now
                </a>
              </div>
              <div className="pricing-table-scroll">
                <table className="w-full min-w-[540px]">
                  <thead>
                    <tr className="border-b border-haven-border">
                      <th className="px-5 py-3 text-left text-haven-muted text-xs font-medium tracking-wide">Up to 20 ft</th>
                      <th className="px-5 py-3 text-left text-haven-muted text-xs font-medium tracking-wide">21–30 ft</th>
                      <th className="px-5 py-3 text-left text-haven-muted text-xs font-medium tracking-wide">31–40 ft</th>
                      <th className="px-5 py-3 text-left text-haven-muted text-xs font-medium tracking-wide">41+ ft</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="px-5 py-4 text-haven-white font-medium text-sm">{service.upTo20ft === 'Quote' ? 'Quote' : formatPrice(service.upTo20ft as number)}</td>
                      <td className="px-5 py-4 text-haven-white font-medium text-sm">{service.ft21to30 === 'Quote' ? 'Quote' : formatPrice(service.ft21to30 as number)}</td>
                      <td className="px-5 py-4 text-haven-white font-medium text-sm">{service.ft31to40 === 'Quote' ? 'Quote' : formatPrice(service.ft31to40 as number)}</td>
                      <td className="px-5 py-4 text-haven-accent text-sm font-medium">Quote</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </AnimateIn>
        ))}
      </Section>

      {/* Aircraft */}
      <Section id="aircraft" className="bg-haven-graphite/30">
        <AnimateIn>
          <h2 className="cinzel text-2xl text-haven-white mb-2">Aircraft Detailing</h2>
          <p className="text-haven-silver text-sm mb-8 max-w-2xl">
            Specialized detailing for small aircraft and business jets. Ongoing service agreements
            are quote-based. We work with FBOs and private hangars in the Upstate SC area.
          </p>
        </AnimateIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {aircraftServices.map((service, i) => (
            <AnimateIn key={service.id} delay={i * 0.08}>
              <div className="card-surface p-6 flex flex-col h-full">
                <h3 className="cinzel text-haven-white text-sm mb-2">{service.name}</h3>
                <p className="text-haven-muted text-xs leading-relaxed flex-1 mb-5">{service.description}</p>
                <div className="mb-4">
                  {service.price === 'Quote' ? (
                    <span className="text-haven-accent text-lg font-medium cinzel">Quote</span>
                  ) : (
                    <span className="text-haven-white text-lg font-medium cinzel">{formatPrice(service.price as number)}</span>
                  )}
                </div>
                <a
                  href={bookingLinks.quote}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-sm w-full justify-center"
                >
                  Request Quote
                </a>
              </div>
            </AnimateIn>
          ))}
        </div>
      </Section>

      {/* Bottom CTA */}
      <Section narrow>
        <AnimateIn>
          <div className="card-surface p-8 text-center">
            <h3 className="cinzel text-haven-white text-xl mb-3">Need a Custom Quote?</h3>
            <p className="text-haven-silver text-sm mb-6 max-w-md mx-auto">
              For large fleet programs, vessels over 41 ft, large aircraft, or severely neglected vehicles,
              reach out for a personalized quote.
            </p>
            <a href={bookingLinks.quote} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Request a Quote
            </a>
          </div>
        </AnimateIn>
      </Section>
    </>
  )
}
