import Link from 'next/link'
import AnimateIn from '@/components/ui/AnimateIn'
import Section from '@/components/ui/Section'
import { ArrowRight } from 'lucide-react'

const specialties = [
  {
    title: 'Work Trucks & Fleet',
    description: 'Cargo vans, passenger vans, work trucks, box trucks, and semi cabs. Fleet programs available.',
    from: 'from $350',
    href: '/specialty#fleet',
    image: 'bg-gradient-to-br from-haven-charcoal to-haven-graphite',
  },
  {
    title: 'RV Detailing',
    description: 'Full-service detailing for Class A, B, and C motorhomes, fifth wheels, and travel trailers.',
    from: 'from $300',
    href: '/specialty#rv',
    image: 'bg-gradient-to-br from-haven-surface to-haven-charcoal',
  },
  {
    title: 'Boat Detailing',
    description: 'Hull washing, full detail, oxidation restoration, and marine ceramic coatings up to 40+ ft.',
    from: 'from $300',
    href: '/specialty#boats',
    image: 'bg-gradient-to-br from-haven-charcoal to-haven-steel',
  },
  {
    title: 'Aircraft Detailing',
    description: 'Specialized detailing for small aircraft, light jets, and business jets. Quote-based ongoing programs.',
    from: 'from $1,000',
    href: '/specialty#aircraft',
    image: 'bg-gradient-to-br from-haven-surface to-haven-graphite',
  },
]

export default function SpecialtyPreviewSection() {
  return (
    <Section className="bg-haven-graphite/30">
      <div className="text-center mb-16">
        <AnimateIn>
          <p className="section-label mb-4">Beyond the Car</p>
        </AnimateIn>
        <AnimateIn delay={0.1}>
          <h2 className="section-title mb-5">Specialty Vehicles</h2>
        </AnimateIn>
        <AnimateIn delay={0.2}>
          <p className="section-subtitle mx-auto">
            HAVEN Detailing goes further. Whatever you drive, tow, float, or fly — we've got you covered.
          </p>
        </AnimateIn>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {specialties.map((item, i) => (
          <AnimateIn key={item.title} delay={i * 0.08}>
            <Link href={item.href} className="group block h-full">
              <div className="card-surface overflow-hidden h-full flex flex-col transition-all duration-300 group-hover:border-haven-steel">
                {/* Image placeholder */}
                <div className={`h-44 ${item.image} flex items-end p-4 relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-haven-black/80 to-transparent" />
                  <span className="relative z-10 text-haven-accent text-xs font-medium tracking-wide">{item.from}</span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-haven-white font-medium mb-2">{item.title}</h3>
                  <p className="text-haven-silver text-sm leading-relaxed flex-1">{item.description}</p>
                  <div className="flex items-center gap-1.5 text-haven-accent text-xs mt-4 group-hover:gap-2.5 transition-all duration-200">
                    View Details
                    <ArrowRight size={12} />
                  </div>
                </div>
              </div>
            </Link>
          </AnimateIn>
        ))}
      </div>

      <AnimateIn delay={0.4}>
        <div className="text-center">
          <Link href="/specialty" className="btn-secondary">
            View All Specialty Services
          </Link>
        </div>
      </AnimateIn>
    </Section>
  )
}
