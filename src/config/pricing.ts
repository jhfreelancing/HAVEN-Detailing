// ============================================================
// HAVEN Detailing — Pricing Data
// Edit this file to update service prices.
// All prices are in USD.
// ============================================================

export type VehicleClass = 'small' | 'medium' | 'large' | 'xl'

export interface PriceByClass {
  small: number
  medium: number
  large: number
  xl: number
}

export interface Service {
  id: string
  name: string
  description: string
  prices: PriceByClass
  membershipEligible: boolean
  quoteOnly?: boolean
  bookingKey?: string
}

// ── Vehicle Class Definitions ─────────────────────────────

export const vehicleClasses: Record<VehicleClass, { label: string; examples: string }> = {
  small: {
    label: 'Small',
    examples: 'Coupe, sedan, small hatchback',
  },
  medium: {
    label: 'Medium',
    examples: 'Crossover, small SUV, wagon',
  },
  large: {
    label: 'Large',
    examples: 'Truck, large SUV, minivan',
  },
  xl: {
    label: 'XL / Specialty',
    examples: 'Escalade, Suburban, lifted truck, Sprinter, work van, exotic, severe condition',
  },
}

// ── Core Auto Services ────────────────────────────────────

export const coreServices: Service[] = [
  {
    id: 'maintenance-wash',
    name: 'Maintenance Wash',
    description:
      'A thorough exterior wash, wheel and tire cleaning, window treatment, and interior wipe-down. Ideal for vehicles kept in regular rotation.',
    prices: { small: 95, medium: 110, large: 125, xl: 150 },
    membershipEligible: true,
    bookingKey: 'maintenanceWash',
  },
  {
    id: 'exterior-detail',
    name: 'Exterior Detail',
    description:
      'Full exterior detail including hand wash, decontamination, paint clay bar, tire dressing, glass cleaning, and paint sealant application.',
    prices: { small: 150, medium: 175, large: 195, xl: 250 },
    membershipEligible: true,
    bookingKey: 'exteriorDetail',
  },
  {
    id: 'interior-detail',
    name: 'Interior Detail',
    description:
      'Deep interior cleaning including vacuuming, shampooing, steam cleaning surfaces, leather or fabric treatment, and odor neutralization.',
    prices: { small: 175, medium: 200, large: 225, xl: 295 },
    membershipEligible: true,
    bookingKey: 'interiorDetail',
  },
  {
    id: 'full-detail',
    name: 'Full Detail',
    description:
      'Complete interior and exterior detailing. The most popular service for vehicle owners who want a comprehensive refresh from top to bottom.',
    prices: { small: 295, medium: 335, large: 375, xl: 475 },
    membershipEligible: true,
    bookingKey: 'fullDetail',
  },
  {
    id: 'premium-reset-detail',
    name: 'Premium Reset Detail',
    description:
      'An intensive, multi-step detail designed to restore a vehicle to its best possible condition using professional-grade products and techniques.',
    prices: { small: 450, medium: 500, large: 550, xl: 675 },
    membershipEligible: false,
    bookingKey: 'premiumResetDetail',
  },
  {
    id: 'luxury-exotic-detail',
    name: 'Luxury / Exotic Detail',
    description:
      'Tailored for high-value vehicles requiring extra care, specialized products, and extended service time. Includes dedicated pre-inspection.',
    prices: { small: 650, medium: 700, large: 750, xl: 900 },
    membershipEligible: false,
    bookingKey: 'luxuryExoticDetail',
  },
]

// ── Membership Pricing ────────────────────────────────────
// Membership applies only to the four eligible core services.

export type MembershipCadence = 'monthly' | 'bimonthly' | 'quarterly'

export const membershipCadences: Record<
  MembershipCadence,
  { label: string; discount: number; description: string }
> = {
  monthly: { label: 'Monthly', discount: 20, description: 'Every Month — 20% Off' },
  bimonthly: { label: 'Every 2 Months', discount: 15, description: 'Every 2 Months — 15% Off' },
  quarterly: { label: 'Every 3 Months', discount: 10, description: 'Every 3 Months — 10% Off' },
}

export interface MembershipPricing {
  serviceId: string
  serviceName: string
  monthly: PriceByClass
  bimonthly: PriceByClass
  quarterly: PriceByClass
}

export const membershipPricing: MembershipPricing[] = [
  {
    serviceId: 'maintenance-wash',
    serviceName: 'Maintenance Wash',
    monthly: { small: 76, medium: 88, large: 100, xl: 120 },
    bimonthly: { small: 81, medium: 94, large: 106, xl: 128 },
    quarterly: { small: 86, medium: 99, large: 113, xl: 135 },
  },
  {
    serviceId: 'exterior-detail',
    serviceName: 'Exterior Detail',
    monthly: { small: 120, medium: 140, large: 156, xl: 200 },
    bimonthly: { small: 128, medium: 149, large: 166, xl: 213 },
    quarterly: { small: 135, medium: 158, large: 176, xl: 225 },
  },
  {
    serviceId: 'interior-detail',
    serviceName: 'Interior Detail',
    monthly: { small: 140, medium: 160, large: 180, xl: 236 },
    bimonthly: { small: 149, medium: 170, large: 191, xl: 251 },
    quarterly: { small: 158, medium: 180, large: 203, xl: 266 },
  },
  {
    serviceId: 'full-detail',
    serviceName: 'Full Detail',
    monthly: { small: 236, medium: 268, large: 300, xl: 380 },
    bimonthly: { small: 251, medium: 285, large: 319, xl: 404 },
    quarterly: { small: 266, medium: 302, large: 338, xl: 428 },
  },
]

// ── Paint Protection & Correction ─────────────────────────

export interface PaintService {
  id: string
  name: string
  description: string
  prices: PriceByClass | { note: string }
  quoteOnly?: boolean
  duration?: string
}

export const paintServices: PaintService[] = [
  {
    id: 'clay-sealant',
    name: 'Clay + Sealant Add-On',
    description: 'Paint decontamination with clay bar treatment and paint sealant protection.',
    prices: { small: 125, medium: 150, large: 175, xl: 225 },
    duration: '60–120 min',
  },
  {
    id: 'ceramic-sealant-6mo',
    name: '6-Month Ceramic Sealant',
    description: 'Entry-level ceramic protection with six months of hydrophobic shine and protection.',
    prices: { small: 175, medium: 225, large: 275, xl: 350 },
    duration: '90–180 min',
  },
  {
    id: 'paint-enhancement',
    name: '1-Step Paint Enhancement',
    description: 'Single-stage machine polish to remove light swirl marks and restore gloss before coating.',
    prices: { small: 450, medium: 550, large: 650, xl: 800 },
    duration: '4–8 hrs',
  },
  {
    id: 'paint-correction',
    name: 'Paint Correction',
    description:
      'Multi-stage machine paint correction to remove heavy swirl marks, scratches, and oxidation.',
    prices: { small: 750, medium: 900, large: 1100, xl: 1400 },
    quoteOnly: true,
    duration: '6–12 hrs',
  },
  {
    id: 'ceramic-coating-2yr',
    name: '2-Year Ceramic Coating',
    description:
      'Professional-grade ceramic coating providing two years of hydrophobic protection and gloss enhancement.',
    prices: { small: 950, medium: 1150, large: 1350, xl: 1600 },
    quoteOnly: true,
    duration: '1–2 days',
  },
  {
    id: 'ceramic-coating-5yr',
    name: '5-Year Ceramic Coating',
    description:
      'Premium long-term ceramic coating for maximum protection, gloss, and durability over five years.',
    prices: { small: 1500, medium: 1800, large: 2100, xl: 2500 },
    quoteOnly: true,
    duration: '1–3 days',
  },
  {
    id: 'wheel-ceramic',
    name: 'Wheel Ceramic Coating',
    description: 'Ceramic coating applied to all four wheels for heat resistance and easy brake dust removal.',
    prices: { small: 300, medium: 350, large: 400, xl: 500 },
    duration: '2–3 hrs',
  },
  {
    id: 'glass-coating',
    name: 'Glass Coating',
    description: 'Hydrophobic glass coating for all windows, improving visibility and water repellency.',
    prices: { small: 150, medium: 175, large: 225, xl: 275 },
    duration: '1–2 hrs',
  },
]

// ── Add-Ons ───────────────────────────────────────────────

export interface AddOn {
  id: string
  name: string
  description: string
  prices: PriceByClass | number | { note: string }
  membershipEligible: false
}

export const addOns: AddOn[] = [
  {
    id: 'pet-hair',
    name: 'Pet Hair Removal',
    description: 'Specialized removal of embedded pet hair from seats, carpet, and cargo areas.',
    prices: { small: 75, medium: 100, large: 125, xl: 175 },
    membershipEligible: false,
  },
  {
    id: 'heavy-stain',
    name: 'Heavy Stain Treatment',
    description: 'Targeted treatment for set-in stains on fabric, carpet, or upholstery.',
    prices: { small: 100, medium: 125, large: 150, xl: 225 },
    membershipEligible: false,
  },
  {
    id: 'smoke-odor',
    name: 'Smoke / Odor Treatment',
    description: 'Multi-step odor neutralization and ozone treatment for smoke or persistent odors.',
    prices: { small: 175, medium: 200, large: 250, xl: 350 },
    membershipEligible: false,
  },
  {
    id: 'engine-bay',
    name: 'Engine Bay Cleaning',
    description: 'Degreasing and detailing of the engine bay for a clean, protected finish.',
    prices: { small: 100, medium: 125, large: 150, xl: 200 },
    membershipEligible: false,
  },
  {
    id: 'headlight-restoration',
    name: 'Headlight Restoration',
    description: 'Professional sanding and polish to restore yellowed or hazy headlight lenses.',
    prices: { small: 125, medium: 125, large: 125, xl: 150 },
    membershipEligible: false,
  },
  {
    id: 'leather-conditioning',
    name: 'Leather Conditioning',
    description: 'Deep cleaning and pH-balanced conditioning treatment for leather surfaces.',
    prices: { small: 75, medium: 100, large: 125, xl: 175 },
    membershipEligible: false,
  },
  {
    id: 'child-seat',
    name: 'Child Seat Cleaning',
    description: 'Thorough cleaning and sanitization of child safety seats.',
    prices: 35, // per seat
    membershipEligible: false,
  },
  {
    id: 'biohazard',
    name: 'Excessive Trash / Biohazard Fee',
    description: 'Applied to vehicles with excessive trash, bodily fluids, mold, or biohazard conditions.',
    prices: { small: 150, medium: 200, large: 250, xl: 350 },
    membershipEligible: false,
  },
  {
    id: 'priority-booking',
    name: 'Same-Day / Priority Booking',
    description: 'Expedited scheduling for same-day or next-available priority appointment.',
    prices: { small: 75, medium: 75, large: 75, xl: 100 },
    membershipEligible: false,
  },
]

// ── Work Trucks / Vans / Fleet ────────────────────────────

export interface FleetService {
  id: string
  name: string
  description: string
  oneTime: number
  monthly?: number
  bimonthly?: number
  quarterly?: number
  membershipEligible: boolean
  quoteOnly?: boolean
}

export const fleetServices: FleetService[] = [
  {
    id: 'cargo-van',
    name: 'Cargo Van Detail',
    description: 'Full interior and exterior detail for cargo vans. Degreasing, vacuuming, and sanitization.',
    oneTime: 495,
    monthly: 396,
    bimonthly: 421,
    quarterly: 446,
    membershipEligible: true,
  },
  {
    id: 'passenger-van',
    name: 'Passenger Van Detail',
    description: 'Complete interior and exterior detail for passenger vans and shuttles.',
    oneTime: 595,
    monthly: 476,
    bimonthly: 506,
    quarterly: 536,
    membershipEligible: true,
  },
  {
    id: 'work-truck-reset',
    name: 'Work Truck Reset',
    description: 'Comprehensive clean and reset for work trucks. Interior deep clean, bed cleaning, exterior detail.',
    oneTime: 650,
    membershipEligible: false,
  },
  {
    id: 'heavy-work-truck',
    name: 'Heavy Work Truck Reset',
    description: 'Extended reset service for heavily used work trucks in demanding conditions.',
    oneTime: 850,
    membershipEligible: false,
  },
  {
    id: 'box-truck-wash',
    name: 'Box Truck Exterior Wash',
    description: 'Professional exterior wash for box trucks and delivery vehicles.',
    oneTime: 350,
    monthly: 280,
    bimonthly: 298,
    quarterly: 315,
    membershipEligible: true,
  },
  {
    id: 'box-truck-full',
    name: 'Box Truck Full Detail',
    description: 'Full interior and exterior detail for box trucks including cab and cargo area.',
    oneTime: 650,
    monthly: 520,
    bimonthly: 553,
    quarterly: 585,
    membershipEligible: true,
  },
  {
    id: 'semi-cab',
    name: 'Semi Cab Detail',
    description: 'Interior and exterior detail for semi-truck cabs including sleeper compartments.',
    oneTime: 700,
    membershipEligible: false,
    quoteOnly: true,
  },
  {
    id: 'semi-cab-premium',
    name: 'Semi Cab Premium Reset',
    description: 'Premium reset for semi cabs with intensive cleaning and restoration.',
    oneTime: 950,
    membershipEligible: false,
  },
]

// ── RV Services ───────────────────────────────────────────

export interface RVService {
  id: string
  name: string
  description: string
  upTo25ft: number | 'Quote'
  ft26to35: number | 'Quote'
  ft36to45: number | 'Quote'
  ft46plus: 'Quote'
  membershipEligible: boolean
  monthlyUpTo25?: number
  monthlyFt26to35?: number
  monthlyFt36to45?: number
}

export const rvServices: RVService[] = [
  {
    id: 'rv-exterior-wash',
    name: 'RV Exterior Wash',
    description: 'Full exterior hand wash, roof cleaning, wheel and tire cleaning, and window treatment.',
    upTo25ft: 300,
    ft26to35: 450,
    ft36to45: 600,
    ft46plus: 'Quote',
    membershipEligible: true,
    monthlyUpTo25: 240,
    monthlyFt26to35: 360,
    monthlyFt36to45: 480,
  },
  {
    id: 'rv-full-detail',
    name: 'RV Full Detail',
    description: 'Complete interior and exterior detail for your RV. Includes all surfaces, appliances, and living areas.',
    upTo25ft: 600,
    ft26to35: 900,
    ft36to45: 1200,
    ft46plus: 'Quote',
    membershipEligible: false,
  },
]

// ── Boat Services ─────────────────────────────────────────

export interface BoatService {
  id: string
  name: string
  description: string
  upTo20ft: number | 'Quote'
  ft21to30: number | 'Quote'
  ft31to40: number | 'Quote'
  ft41plus: 'Quote'
  membershipEligible: boolean
}

export const boatServices: BoatService[] = [
  {
    id: 'boat-wash',
    name: 'Boat Wash / Maintenance',
    description: 'Hull wash, deck cleaning, cockpit wipe-down, and canvas cleaning.',
    upTo20ft: 300,
    ft21to30: 450,
    ft31to40: 600,
    ft41plus: 'Quote',
    membershipEligible: true,
  },
  {
    id: 'boat-full-detail',
    name: 'Full Boat Detail + Wax',
    description: 'Complete hull oxidation removal, compound polish, wax protection, interior detail.',
    upTo20ft: 750,
    ft21to30: 1050,
    ft31to40: 1350,
    ft41plus: 'Quote',
    membershipEligible: false,
  },
  {
    id: 'oxidation-restoration',
    name: 'Oxidation / Gelcoat Restoration',
    description: 'Multi-step oxidation removal and gelcoat restoration for faded or chalky hulls.',
    upTo20ft: 1200,
    ft21to30: 1800,
    ft31to40: 2500,
    ft41plus: 'Quote',
    membershipEligible: false,
  },
  {
    id: 'boat-ceramic',
    name: 'Boat Ceramic Coating',
    description: 'Marine-grade ceramic coating for long-term hull protection and gloss.',
    upTo20ft: 2000,
    ft21to30: 3000,
    ft31to40: 4000,
    ft41plus: 'Quote',
    membershipEligible: false,
  },
]

// ── Aircraft / Jet Detailing ──────────────────────────────

export interface AircraftService {
  id: string
  name: string
  description: string
  price: number | 'Quote'
  quoteOnly: boolean
}

export const aircraftServices: AircraftService[] = [
  {
    id: 'small-aircraft',
    name: 'Small Aircraft Detail',
    description: 'Complete interior and exterior detailing for small aircraft including Cessna and Piper types.',
    price: 1000,
    quoteOnly: false,
  },
  {
    id: 'midsize-jet',
    name: 'Mid-Size Jet Detail',
    description: 'Full interior and exterior detailing for light and mid-size business jets.',
    price: 2500,
    quoteOnly: false,
  },
  {
    id: 'large-jet',
    name: 'Large Jet Detail',
    description: 'Comprehensive detailing for large business jets and executive aircraft.',
    price: 5000,
    quoteOnly: false,
  },
  {
    id: 'specialty-aircraft',
    name: 'Specialty / Large Aircraft',
    description: 'Custom detailing for large or specialty aircraft. Pricing requires consultation.',
    price: 'Quote',
    quoteOnly: true,
  },
]
