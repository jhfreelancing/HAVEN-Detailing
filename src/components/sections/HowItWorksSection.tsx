import AnimateIn from '@/components/ui/AnimateIn'
import Section from '@/components/ui/Section'

const steps = [
  {
    number: '01',
    title: 'Choose Your Service',
    description: 'Select from our full menu of auto, specialty, boat, RV, or fleet detailing services. Pricing is clear by vehicle class.',
  },
  {
    number: '02',
    title: 'Pick Your Time',
    description: 'Book online in minutes. Choose any available slot Monday through Saturday, 8 AM to 6 PM.',
  },
  {
    number: '03',
    title: 'Secure Your Appointment',
    description: 'A small deposit secures your spot and applies toward your final total. You\'ll receive a confirmation and day-before reminder.',
  },
  {
    number: '04',
    title: 'We Come to You',
    description: 'Our detailer arrives at your location with all equipment, products, and supplies. No drop-off, no trip, no waiting.',
  },
  {
    number: '05',
    title: 'Enjoy the Result',
    description: 'Walk out to a freshly detailed vehicle. Recurring members enjoy ongoing priority scheduling and membership rates.',
  },
]

export default function HowItWorksSection() {
  return (
    <Section>
      <div className="text-center mb-16">
        <AnimateIn>
          <p className="section-label mb-4">The Process</p>
        </AnimateIn>
        <AnimateIn delay={0.1}>
          <h2 className="section-title mb-5">How It Works</h2>
        </AnimateIn>
        <AnimateIn delay={0.2}>
          <p className="section-subtitle mx-auto">
            Premium mobile detailing shouldn't be complicated. Five simple steps is all it takes.
          </p>
        </AnimateIn>
      </div>

      <div className="relative">
        {/* Vertical line on desktop */}
        <div className="hidden lg:block absolute left-[calc(50%-0.5px)] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-haven-border to-transparent" />

        <div className="flex flex-col gap-12 lg:gap-0">
          {steps.map((step, i) => {
            const isEven = i % 2 === 0
            return (
              <AnimateIn key={step.number} delay={i * 0.1} direction={isEven ? 'right' : 'left'}>
                <div className={`lg:flex lg:items-center lg:gap-16 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  {/* Content */}
                  <div className={`flex-1 ${isEven ? 'lg:text-right' : 'lg:text-left'}`}>
                    <div className={`flex items-start gap-5 ${isEven ? 'lg:flex-row-reverse lg:text-right' : ''}`}>
                      <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-sm bg-haven-surface border border-haven-border lg:hidden">
                        <span className="cinzel text-haven-accent text-sm">{step.number}</span>
                      </div>
                      <div>
                        <h3 className="text-haven-white font-medium text-lg mb-2">{step.title}</h3>
                        <p className="text-haven-silver text-sm leading-relaxed max-w-sm">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Center number (desktop only) */}
                  <div className="hidden lg:flex flex-shrink-0 w-16 h-16 items-center justify-center rounded-sm bg-haven-surface border border-haven-border relative z-10">
                    <span className="cinzel text-haven-accent text-base font-medium">{step.number}</span>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="flex-1 hidden lg:block" />
                </div>
              </AnimateIn>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
