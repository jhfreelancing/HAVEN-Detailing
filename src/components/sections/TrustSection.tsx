import AnimateIn from '@/components/ui/AnimateIn'
import { Shield, Star, MapPin, Clock, Zap, CreditCard } from 'lucide-react'

const trustPoints = [
  { icon: MapPin, label: 'We Come to You', desc: 'Fully mobile — your driveway, garage, or workplace' },
  { icon: Shield, label: 'Premium Products', desc: 'Professional-grade, paint-safe products only' },
  { icon: Clock, label: 'Easy Booking', desc: 'Online scheduling with day-before reminders' },
  { icon: Star, label: 'Transparent Pricing', desc: 'No surprises — clear pricing by vehicle class' },
  { icon: CreditCard, label: 'Secure Deposits', desc: 'Deposits secure your appointment and apply to total' },
  { icon: Zap, label: 'Every Vehicle Type', desc: 'Cars, trucks, boats, RVs, fleet, and aircraft' },
]

export default function TrustSection() {
  return (
    <section className="py-16 md:py-20 px-5 md:px-8 lg:px-12 border-t border-haven-border bg-haven-graphite/50">
      <div className="max-w-8xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
          {trustPoints.map((point, i) => (
            <AnimateIn key={point.label} delay={i * 0.06}>
              <div className="flex flex-col items-start gap-3">
                <div className="w-9 h-9 flex items-center justify-center rounded-sm bg-haven-surface border border-haven-border">
                  <point.icon size={16} className="text-haven-accent" />
                </div>
                <div>
                  <p className="text-haven-white text-sm font-medium mb-1">{point.label}</p>
                  <p className="text-haven-muted text-xs leading-relaxed">{point.desc}</p>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
