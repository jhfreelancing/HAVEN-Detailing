// ============================================================
// HAVEN Detailing — FAQ Data
// Edit this file to add, remove, or update FAQ entries.
// ============================================================

export interface FAQ {
  id: string
  question: string
  answer: string
  category?: string
}

export const faqs: FAQ[] = [
  {
    id: 'mobile',
    question: 'Are you a mobile service?',
    answer:
      'Yes. HAVEN Detailing is fully mobile. We bring all of our professional equipment, products, and supplies directly to your location — whether that\'s your driveway, garage, workplace, or storage facility. You do not need to take your vehicle anywhere.',
    category: 'General',
  },
  {
    id: 'service-areas',
    question: 'What areas do you serve?',
    answer:
      'We serve Greenville, SC and the surrounding Upstate South Carolina area including Greer, Mauldin, Simpsonville, Taylors, Travelers Rest, Easley, Five Forks, and nearby communities. If you\'re unsure whether your location is covered, contact us and we\'ll confirm.',
    category: 'General',
  },
  {
    id: 'how-to-book',
    question: 'How do I book an appointment?',
    answer:
      'You can book directly online using the Book Now button on any page. Select your service and vehicle class, choose an available time, and complete your deposit to secure your appointment. For quote-only services or specialty vehicles, use the Request a Quote form and we\'ll follow up promptly.',
    category: 'Booking',
  },
  {
    id: 'reminders',
    question: 'Will I get a reminder before my appointment?',
    answer:
      'Yes. After booking, you will receive an immediate confirmation email with your appointment details and a calendar invitation. You will also receive a reminder the day before your appointment. Reminders are handled through our scheduling system so you can also reschedule or cancel directly from your confirmation.',
    category: 'Booking',
  },
  {
    id: 'vehicle-class',
    question: 'How do I know which vehicle class applies to me?',
    answer:
      'Small covers coupes, sedans, and small hatchbacks. Medium covers crossovers, small SUVs, and wagons. Large covers trucks, large SUVs, and minivans. XL / Specialty applies to full-size Escalades, Suburbans, lifted trucks, Sprinter vans, work vans, exotic vehicles, or any vehicle requiring extra care or time due to size or condition. If you\'re unsure, select the closest class — we\'ll confirm during booking.',
    category: 'Services',
  },
  {
    id: 'water-power',
    question: 'Do you need access to water or power?',
    answer:
      'For most services, access to a standard outdoor water spigot and a standard electrical outlet (110V) is preferred. We carry water and battery-powered equipment for locations without utilities, but please note this in your booking so we can plan accordingly. Some services, like a full detail, benefit significantly from full access to water and power.',
    category: 'Booking',
  },
  {
    id: 'deposits',
    question: 'How do deposits work?',
    answer:
      'A deposit is required to secure your appointment. Standard deposits are $50, premium detail deposits are $100, and ceramic coating, boat, RV, or aircraft deposits are $250 or more. Your deposit is applied toward your final service total — it is not an additional fee. Deposits are collected securely through our booking system at the time of scheduling.',
    category: 'Booking',
  },
  {
    id: 'severe-condition',
    question: 'What happens if my vehicle is in severe condition?',
    answer:
      'Pricing on the website assumes standard vehicle condition. If your vehicle has excessive pet hair, heavy staining, smoke or odor issues, biohazard conditions, excessive trash, mold, or severe neglect, additional fees apply. These are clearly listed as add-ons on our pricing page. For extreme cases, we may require photos or a quote before confirming your appointment.',
    category: 'Services',
  },
  {
    id: 'membership-eligibility',
    question: 'Are membership discounts available for every service?',
    answer:
      'Membership discounts apply to four eligible recurring services: Maintenance Wash, Exterior Detail, Interior Detail, and Full Detail. They do not apply to add-ons, paint correction, ceramic coatings, oxidation restoration, Premium Reset Detail, Luxury/Exotic Detail, RV full details, boat full details, aircraft services, or quote-only work. Memberships are designed for regular maintenance of vehicles already in reasonable condition.',
    category: 'Memberships',
  },
  {
    id: 'monthly-recurring',
    question: 'Can I book monthly recurring service?',
    answer:
      'Yes. Our recurring care membership offers scheduling on a monthly, every-two-month, or every-three-month cadence with discounts of 20%, 15%, and 10% respectively. After enrolling, your preferred slot will be reserved on your chosen schedule. Skipped appointments can be rescheduled once but do not roll over indefinitely.',
    category: 'Memberships',
  },
  {
    id: 'luxury-exotic',
    question: 'Do you detail luxury or exotic vehicles?',
    answer:
      'Yes. HAVEN Detailing is equipped for luxury and exotic vehicles including Ferrari, Lamborghini, Porsche, McLaren, Aston Martin, Bentley, Rolls-Royce, and similar marques. These vehicles fall under our Luxury / Exotic Detail tier and XL / Specialty class pricing. We use only pH-neutral, paint-safe products appropriate for high-end finishes.',
    category: 'Specialty',
  },
  {
    id: 'specialty-vehicles',
    question: 'Do you detail boats, RVs, work trucks, and aircraft?',
    answer:
      'Yes. We offer detailing for boats, RVs, work trucks, cargo vans, passenger vans, box trucks, semi cabs, small aircraft, and business jets. Each category has its own pricing structure based on size. Some specialty services — particularly large aircraft and severely neglected vessels — are quote-only. See the Specialty Vehicles page for complete details.',
    category: 'Specialty',
  },
  {
    id: 'duration',
    question: 'How long does each service take?',
    answer:
      'Duration varies by service and vehicle class. A Maintenance Wash typically takes 60–90 minutes. A Full Detail ranges from 4–6 hours. Premium Reset and Luxury/Exotic services can take a full day. Ceramic coatings and paint correction may require multiple days. Estimated durations are shown on the Services & Pricing page. Appointments include a 30-minute travel and setup buffer.',
    category: 'Services',
  },
  {
    id: 'weather',
    question: 'What if the weather is bad on my appointment day?',
    answer:
      'We monitor weather closely. In the event of rain or conditions that would compromise service quality, we will contact you as early as possible to reschedule at no penalty. Weather-related rescheduling is always handled professionally and cooperatively — your deposit is never forfeited due to weather.',
    category: 'Booking',
  },
  {
    id: 'cancellation',
    question: 'What is your cancellation policy?',
    answer:
      'Appointments may be rescheduled with at least 24 hours\' notice at no penalty. Same-day cancellations may result in deposit forfeiture. Weather-related rescheduling is handled professionally with no penalty. Severe-condition vehicles may require adjusted pricing before service begins. See the full policy on our Policies page.',
    category: 'Booking',
  },
  {
    id: 'reschedule',
    question: 'Can I reschedule my appointment?',
    answer:
      'Yes. Your booking confirmation includes a direct link to reschedule. If you reschedule with at least 24 hours\' notice, no penalty applies. Rescheduling requests within 24 hours of your appointment are handled case by case.',
    category: 'Booking',
  },
  {
    id: 'quote-only-final',
    question: 'Are quote-only prices final?',
    answer:
      'No. Quote-only services — including paint correction, multi-year ceramic coatings, large boat or RV work, aircraft, and severe-condition vehicles — require review of photos or an in-person inspection before a final price is confirmed. Displayed prices are starting estimates only. We will never begin work on a quote-only service without written confirmation of the final scope and price.',
    category: 'Services',
  },
  {
    id: 'fleet',
    question: 'Do you offer fleet maintenance?',
    answer:
      'Yes. We offer fleet maintenance programs for businesses with multiple vehicles including cargo vans, passenger vans, work trucks, and box trucks. Fleet pricing is listed on the Specialty Vehicles page. For larger fleets or custom programs, use the quote form to describe your needs and we\'ll build a recurring plan.',
    category: 'Specialty',
  },
]
