import Link from 'next/link'
import AnimateIn from '@/components/ui/AnimateIn'
import Section from '@/components/ui/Section'
import { MapPin } from 'lucide-react'
import { siteSettings } from '@/config/siteSettings'

export default function ServiceAreaSection() {
  return (
    <Section className="bg-haven-graphite/30">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <AnimateIn>
            <p className="section-label mb-4">Where We Serve</p>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <h2 className="section-title mb-6">Greenville, SC & Upstate South Carolina</h2>
          </AnimateIn>
          <AnimateIn delay={0.2}>
            <p className="text-haven-silver text-base leading-relaxed mb-8">
              HAVEN Detailing serves Greenville and the surrounding Upstate SC area. We come to your
              home, workplace, storage facility, or marina — wherever your vehicle is parked.
            </p>
          </AnimateIn>

          <AnimateIn delay={0.3}>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {siteSettings.serviceAreas.map((area) => (
                <div key={area} className="flex items-center gap-2.5">
                  <MapPin size={13} className="text-haven-accent flex-shrink-0" />
                  <span className="text-haven-silver text-sm">{area}, SC</span>
                </div>
              ))}
              <div className="flex items-center gap-2.5 col-span-2">
                <MapPin size={13} className="text-haven-accent flex-shrink-0" />
                <span className="text-haven-silver text-sm">And surrounding Upstate SC communities</span>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.4}>
            <div className="flex flex-wrap gap-3">
              <Link href="/service-area" className="btn-secondary text-sm">
                View Full Service Area
              </Link>
            </div>
          </AnimateIn>
        </div>

        {/* Map placeholder */}
        <AnimateIn delay={0.2} direction="left">
          <div className="relative rounded-sm overflow-hidden border border-haven-border h-80 lg:h-96 bg-haven-surface flex items-center justify-center">
            {/* Replace with a real Google Maps embed or static map image */}
            <div className="text-center">
              <MapPin size={40} className="text-haven-accent mx-auto mb-4 opacity-50" />
              <p className="text-haven-muted text-sm">Greenville, SC</p>
              <p className="text-haven-muted text-xs mt-1">
                {/* Add Google Maps embed here */}
                Map embed — replace with Google Maps iframe
              </p>
            </div>
            {/*
            To embed a real map, replace the above with:
            <iframe
              src="https://www.google.com/maps/embed?pb=YOUR_EMBED_URL"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="HAVEN Detailing service area"
            />
            */}
          </div>
        </AnimateIn>
      </div>
    </Section>
  )
}
