// ============================================================
// HAVEN Detailing — Service Durations
// Edit this file to adjust appointment time estimates.
// Durations are used for display only — actual scheduling
// durations are set inside Calendly or Cal.com event types.
// ============================================================

export interface ServiceDuration {
  small: string
  medium: string
  large: string
  xl: string
}

export const serviceDurations: Record<string, ServiceDuration> = {
  'maintenance-wash': {
    small: '60 min',
    medium: '60 min',
    large: '75 min',
    xl: '90 min',
  },
  'exterior-detail': {
    small: '2 hrs',
    medium: '2 hrs 15 min',
    large: '2 hrs 30 min',
    xl: '3 hrs',
  },
  'interior-detail': {
    small: '2 hrs',
    medium: '2 hrs 30 min',
    large: '3 hrs',
    xl: '4 hrs',
  },
  'full-detail': {
    small: '4 hrs',
    medium: '4 hrs 30 min',
    large: '5 hrs',
    xl: '6 hrs',
  },
  'premium-reset-detail': {
    small: '6 hrs',
    medium: '7 hrs',
    large: '8 hrs',
    xl: '9 hrs',
  },
  'luxury-exotic-detail': {
    small: '8 hrs',
    medium: '9 hrs',
    large: '10 hrs',
    xl: '12 hrs',
  },
}

// Paint services have variable durations
export const paintDurations: Record<string, string> = {
  'clay-sealant': '60–120 min depending on vehicle size',
  'ceramic-sealant-6mo': '90–180 min depending on vehicle size',
  'paint-enhancement': '4–8 hours depending on vehicle size',
  'paint-correction': '6–12 hours depending on vehicle size',
  'ceramic-coating-2yr': '1–2 days depending on vehicle size and condition',
  'ceramic-coating-5yr': '1–3 days depending on vehicle size and condition',
  'wheel-ceramic': '2–3 hours',
  'glass-coating': '1–2 hours',
}
