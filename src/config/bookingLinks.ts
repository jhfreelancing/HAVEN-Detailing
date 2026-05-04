// ============================================================
// HAVEN Detailing — Booking Links Configuration
//
// HOW TO USE:
// 1. Create your Calendly or Cal.com account.
// 2. Create event types for each service + vehicle class combo.
// 3. Copy the event link for each event type.
// 4. Paste the link into the correct field below.
// 5. If a specific link is not yet set, the site will fall
//    back to the `general` link automatically.
//
// IMPORTANT: Never paste secret API keys or credentials here.
// Only paste public booking page URLs.
// ============================================================

export const bookingLinks = {
  // ── Main booking link ──────────────────────────────────────
  // Used as the fallback for all Book Now buttons
  general: 'https://calendly.com/havendetailing',

  // ── Quote / contact form ──────────────────────────────────
  // Used for quote-only services (paint correction, ceramic,
  // boats, aircraft, severe condition, etc.)
  quote: 'https://calendly.com/havendetailing/quote',

  // ── Membership booking link ───────────────────────────────
  membership: 'https://calendly.com/havendetailing/membership',

  // ── Core Auto Services ────────────────────────────────────
  // Format: serviceKey_vehicleClass
  // Leave as '' to fall back to the general link.

  maintenanceWash: {
    small: '',
    medium: '',
    large: '',
    xl: '',
  },

  exteriorDetail: {
    small: '',
    medium: '',
    large: '',
    xl: '',
  },

  interiorDetail: {
    small: '',
    medium: '',
    large: '',
    xl: '',
  },

  fullDetail: {
    small: '',
    medium: '',
    large: '',
    xl: '',
  },

  premiumResetDetail: {
    small: '',
    medium: '',
    large: '',
    xl: '',
  },

  luxuryExoticDetail: {
    small: '',
    medium: '',
    large: '',
    xl: '',
  },

  // ── Paint Protection / Correction ─────────────────────────
  // These are quote/consultation services for multi-day work.
  paintCorrection: '',
  ceramicCoating2yr: '',
  ceramicCoating5yr: '',
  clayAndSealant: '',
  ceramicSealant6mo: '',
  paintEnhancement: '',
  wheelCeramic: '',
  glassCeramic: '',

  // ── Specialty Vehicles ────────────────────────────────────
  // Most specialty services are quote-only.
  // Set a link or leave '' to route to quote form.
  workTruckFleet: '',
  rvServices: '',
  boatServices: '',
  aircraftServices: '', // Always quote-only

  // ── Stripe Checkout / Deposit Links ──────────────────────
  // These are used if deposits are handled separately from
  // the Calendly/Cal.com payment flow.
  // Leave '' if Calendly/Cal.com handles deposits natively.
  stripe: {
    depositStandard: '', // $50 deposit
    depositPremium: '', // $100 deposit
    depositSpecialty: '', // $250+ deposit
  },
}

// Helper: returns the best booking link for a given service
// and vehicle class, falling back to general if not set.
export function getBookingLink(
  service: keyof typeof bookingLinks,
  vehicleClass?: 'small' | 'medium' | 'large' | 'xl'
): string {
  const entry = bookingLinks[service]
  if (typeof entry === 'string') {
    return entry || bookingLinks.general
  }
  if (typeof entry === 'object' && vehicleClass && entry !== null) {
    const classedEntry = entry as Record<string, string>
    return classedEntry[vehicleClass] || bookingLinks.general
  }
  return bookingLinks.general
}
