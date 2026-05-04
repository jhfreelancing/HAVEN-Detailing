import type { Metadata } from 'next'
import Section from '@/components/ui/Section'
import AnimateIn from '@/components/ui/AnimateIn'
import PricingTable from '@/components/sections/PricingTable'
import {
  coreServices,
  paintServices,
  addOns,
  vehicleClasses,
} from '@/config/pricing'
import { bookingLinks } from '@/config/bookingLinks'
import { serviceDurations, paintDurations } from '@/config/serviceDurations'
import { formatPrice } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Services & Pricing | HAVEN Detailing — Greenville, SC',
  description:
    'Full pricing for mobile detailing services in Greenville, SC. Maintenance wash, exterior detail, interior detail, full detail, paint correction, ceramic coatings, and add-ons.',
}

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <section className="pt-32 pb-16 px-5 md:px-8 lg:px-12 bg-haven-graphite border-b border-haven-border">
        <div className="max-w-8xl mx-auto">
          <AnimateIn>
            <p className="section-label mb-4">Transparent Pricing</p>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <h1 className="section-title mb-5">Services & Pricing</h1>
          </AnimateIn>
          <AnimateIn delay={0.2}>
            <p className="section-subtitle">
              All pricing is shown by vehicle class. Pricing assumes standard vehicle condition.
              Heavy condition vehicles, excessive pet hair, severe staining, odor, or biohazard situations
              may require add-ons or adjusted pricing.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Vehicle Classes */}
      <Section id="vehicle-classes">
        <AnimateIn>
          <h2 className="cinzel text-2xl text-haven-white mb-8">Vehicle Classes</h2>
        </AnimateIn>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          {Object.entries(vehicleClasses).map(([key, cls], i) => (
            <AnimateIn key={key} delay={i * 0.07}>
              <div className="card-surface p-5">
                <p className="cinzel text-haven-white text-sm mb-2">{cls.label}</p>
                <p className="text-haven-muted text-xs leading-relaxed">{cls.examples}</p>
              </div>
            </AnimateIn>
          ))}
        </div>
        <AnimateIn delay={0.3}>
          <p className="text-haven-muted text-xs mt-4">
            Not sure which class applies? Select the closest match when booking — we'll confirm before your appointment.
          </p>
        </AnimateIn>
      </Section>

      {/* Core Auto Services */}
      <Section id="core-services" className="bg-haven-graphite/30">
        <AnimateIn>
          <h2 className="cinzel text-2xl text-haven-white mb-2">Auto Detailing</h2>
          <p className="text-haven-silver text-sm mb-8 max-w-2xl">
            Mobile detailing for daily drivers, family vehicles, luxury cars, and everything in between.
          </p>
        </AnimateIn>

        <div className="space-y-8">
          {coreServices.map((service, i) => (
            <AnimateIn key={service.id} delay={i * 0.06}>
              <div id={service.id} className="card-surface overflow-hidden">
                <div className="p-5 md:p-6 border-b border-haven-border flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="cinzel text-haven-white text-lg">{service.name}</h3>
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
                    Book This Service
                  </a>
                </div>
                <div className="pricing-table-scroll">
                  <table className="w-full min-w-[480px]">
                    <thead>
                      <tr className="border-b border-haven-border">
                        {Object.values(vehicleClasses).map((cls) => (
                          <th key={cls.label} className="px-5 py-3 text-left text-haven-muted text-xs font-medium tracking-wide">
                            {cls.label}
                          </th>
                        ))}
                        <th className="px-5 py-3 text-left text-haven-muted text-xs font-medium tracking-wide">
                          Est. Duration
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        {Object.keys(vehicleClasses).map((key) => (
                          <td key={key} className="px-5 py-4 text-haven-white font-medium">
                            {formatPrice(service.prices[key as keyof typeof service.prices])}
                          </td>
                        ))}
                        <td className="px-5 py-4 text-haven-silver text-sm">
                          {serviceDurations[service.id]
                            ? `${serviceDurations[service.id].small}–${serviceDurations[service.id].xl}`
                            : '—'}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </Section>

      {/* Paint Protection */}
      <Section id="paint-protection">
        <AnimateIn>
          <h2 className="cinzel text-2xl text-haven-white mb-2">Paint Protection & Correction</h2>
          <p className="text-haven-silver text-sm mb-8 max-w-2xl">
            From basic sealants to multi-day ceramic coating installations and full paint correction.
            Services marked Quote Required include an inspection before final pricing is confirmed.
          </p>
        </AnimateIn>

        <div className="space-y-5">
          {paintServices.map((service, i) => (
            <AnimateIn key={service.id} delay={i * 0.06}>
              <div id={service.id} className="card-surface overflow-hidden">
                <div className="p-5 md:p-6 border-b border-haven-border flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                      <h3 className="cinzel text-haven-white text-base">{service.name}</h3>
                      {service.quoteOnly && (
                        <span className="text-[10px] font-medium tracking-wider text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-sm uppercase">
                          Quote Required
                        </span>
                      )}
                    </div>
                    <p className="text-haven-silver text-sm">{service.description}</p>
                    {service.duration && (
                      <p className="text-haven-muted text-xs mt-1">Est. time: {service.duration}</p>
                    )}
                  </div>
                  <a
                    href={service.quoteOnly ? bookingLinks.quote : bookingLinks.general}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={service.quoteOnly ? 'btn-secondary flex-shrink-0 text-sm' : 'btn-primary flex-shrink-0 text-sm'}
                  >
                    {service.quoteOnly ? 'Request Quote' : 'Book This Service'}
                  </a>
                </div>
                {'small' in service.prices ? (
                  <div className="pricing-table-scroll">
                    <table className="w-full min-w-[480px]">
                      <thead>
                        <tr className="border-b border-haven-border">
                          {Object.values(vehicleClasses).map((cls) => (
                            <th key={cls.label} className="px-5 py-3 text-left text-haven-muted text-xs font-medium tracking-wide">
                              {cls.label}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          {Object.keys(vehicleClasses).map((key) => {
                            const prices = service.prices as Record<string, number>
                            return (
                              <td key={key} className="px-5 py-4 text-haven-white font-medium">
                                {formatPrice(prices[key])}
                              </td>
                            )
                          })}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="px-5 py-4">
                    <span className="text-haven-muted text-sm">Pricing requires inspection — contact us for a quote.</span>
                  </div>
                )}
              </div>
            </AnimateIn>
          ))}
        </div>
      </Section>

      {/* Add-Ons */}
      <Section id="add-ons" className="bg-haven-graphite/30">
        <AnimateIn>
          <h2 className="cinzel text-2xl text-haven-white mb-2">Add-On Services</h2>
          <p className="text-haven-silver text-sm mb-8 max-w-2xl">
            Add-ons are available with any core service. They are not discounted under membership plans.
            Add-on charges for severe condition vehicles are assessed at time of service.
          </p>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {addOns.map((addon, i) => (
            <AnimateIn key={addon.id} delay={i * 0.05}>
              <div className="card-surface p-5">
                <h3 className="text-haven-white font-medium text-sm mb-1.5">{addon.name}</h3>
                <p className="text-haven-muted text-xs mb-4 leading-relaxed">{addon.description}</p>
                {typeof addon.prices === 'number' ? (
                  <p className="text-haven-white text-sm font-medium">${addon.prices} <span className="text-haven-muted font-normal text-xs">per seat</span></p>
                ) : 'small' in addon.prices ? (
                  <div className="grid grid-cols-4 gap-2">
                    {Object.entries(vehicleClasses).map(([key, cls]) => (
                      <div key={key}>
                        <p className="text-haven-muted text-[10px] mb-0.5">{cls.label}</p>
                        <p className="text-haven-white text-sm font-medium">
                          ${(addon.prices as Record<string, number>)[key]}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </AnimateIn>
          ))}
        </div>
      </Section>

      {/* Booking note */}
      <Section narrow>
        <AnimateIn>
          <div className="card-surface p-8 text-center">
            <h3 className="cinzel text-haven-white text-xl mb-4">Ready to Book?</h3>
            <p className="text-haven-silver text-sm mb-6 max-w-md mx-auto">
              Deposits secure your appointment and apply to your final total.
              Minimum mobile appointment: $150.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href={bookingLinks.general} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Book Now
              </a>
              <a href={bookingLinks.quote} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Request a Quote
              </a>
            </div>
          </div>
        </AnimateIn>
      </Section>
    </>
  )
}
