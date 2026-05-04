import AnimateIn from '@/components/ui/AnimateIn'
import Section from '@/components/ui/Section'
import { Star } from 'lucide-react'
import { siteSettings } from '@/config/siteSettings'

// Replace these with real reviews when available
const testimonials = [
  {
    name: 'James R.',
    vehicle: 'BMW 5 Series',
    location: 'Greenville, SC',
    rating: 5,
    text: 'Absolutely incredible service. They came to my driveway and left my car looking better than the day I bought it. The paint correction on my hood is flawless.',
  },
  {
    name: 'Sarah M.',
    vehicle: 'Chevrolet Suburban',
    location: 'Simpsonville, SC',
    rating: 5,
    text: 'I have four kids and two dogs. My suburban was a disaster. The interior detail was beyond anything I expected. It smells fresh, looks showroom clean, and booking online was so easy.',
  },
  {
    name: 'Marcus T.',
    vehicle: 'Ford F-250 Work Truck',
    location: 'Greer, SC',
    rating: 5,
    text: 'They handle my fleet vans every two months. The recurring plan saves me money and keeps my vehicles looking professional. Couldn't ask for a better service.',
  },
  {
    name: 'Emily K.',
    vehicle: 'Porsche Cayenne',
    location: 'Travelers Rest, SC',
    rating: 5,
    text: 'I was nervous about letting anyone near my Cayenne but they absolutely delivered. Professional, careful, and the ceramic coating looks incredible.',
  },
  {
    name: 'David L.',
    vehicle: '2022 Mastercraft Boat',
    location: 'Greenville, SC',
    rating: 5,
    text: 'Had the full boat detail and wax done. They came to the marina and the hull looks brand new. Will be booking the oxidation treatment on my older boat next.',
  },
  {
    name: 'Rachel H.',
    vehicle: 'Toyota Sienna',
    location: 'Mauldin, SC',
    rating: 5,
    text: 'The day-before reminder was a nice touch. They showed up on time, worked efficiently, and the result was perfect. The monthly membership was an easy decision.',
  },
]

export default function TestimonialsSection() {
  return (
    <Section>
      <div className="text-center mb-16">
        <AnimateIn>
          <p className="section-label mb-4">Reviews</p>
        </AnimateIn>
        <AnimateIn delay={0.1}>
          <h2 className="section-title mb-5">What Clients Say</h2>
        </AnimateIn>
        <AnimateIn delay={0.2}>
          <p className="section-subtitle mx-auto">
            Real results for real vehicles across Greenville and Upstate SC.
          </p>
        </AnimateIn>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
        {testimonials.map((review, i) => (
          <AnimateIn key={review.name} delay={i * 0.07}>
            <div className="card-surface p-6 h-full flex flex-col">
              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-4">
                {Array.from({ length: review.rating }).map((_, si) => (
                  <Star key={si} size={13} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
              {/* Text */}
              <p className="text-haven-silver text-sm leading-relaxed flex-1 mb-5 italic">
                "{review.text}"
              </p>
              {/* Author */}
              <div className="pt-4 border-t border-haven-border">
                <p className="text-haven-white text-sm font-medium">{review.name}</p>
                <p className="text-haven-muted text-xs mt-0.5">{review.vehicle} · {review.location}</p>
              </div>
            </div>
          </AnimateIn>
        ))}
      </div>

      <AnimateIn delay={0.4}>
        <div className="text-center">
          {siteSettings.reviewLink && (
            <a
              href={siteSettings.reviewLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost text-haven-accent hover:text-haven-accent-light"
            >
              Leave a Review on Google
            </a>
          )}
        </div>
      </AnimateIn>
    </Section>
  )
}
