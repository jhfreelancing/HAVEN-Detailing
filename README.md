# HAVEN Detailing — Website README

Premium mobile detailing website for HAVEN Detailing in Greenville, SC.
Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

---

## Table of Contents

1. [Quick Start](#1-quick-start)
2. [Project Structure](#2-project-structure)
3. [Deploying to Vercel](#3-deploying-to-vercel)
4. [Updating Contact Info](#4-updating-contact-info)
5. [Updating Pricing](#5-updating-pricing)
6. [Updating Service Durations](#6-updating-service-durations)
7. [Updating Booking Links](#7-updating-booking-links)
8. [Connecting Calendly](#8-connecting-calendly)
9. [Connecting Cal.com](#9-connecting-calcom)
10. [Connecting Stripe](#10-connecting-stripe)
11. [Setting Booking Deposits](#11-setting-booking-deposits)
12. [Creating Service-Specific Event Types](#12-creating-service-specific-event-types)
13. [Setting 30-Minute Buffers](#13-setting-30-minute-buffers)
14. [Setting Business Hours](#14-setting-business-hours)
15. [Setting Appointment Reminders](#15-setting-appointment-reminders)
16. [Setting Confirmation Emails](#16-setting-confirmation-emails)
17. [Connecting a Domain](#17-connecting-a-domain)
18. [Connecting Google Analytics & Search Console](#18-connecting-google-analytics--search-console)
19. [Connecting the Contact / Quote Form](#19-connecting-the-contact--quote-form)
20. [Replacing Placeholder Images](#20-replacing-placeholder-images)
21. [Enabling or Hiding Founding Month Reservations](#21-enabling-or-hiding-founding-month-reservations)
22. [Booking Questions Checklist](#22-booking-questions-checklist)
23. [Appointment Reminder Copy](#23-appointment-reminder-copy)

---

## 1. Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Install & Run

```bash
# Clone or extract the project
cd haven-detailing

# Install dependencies
npm install

# Run development server
npm run dev

# Visit http://localhost:3000
```

### Build for Production

```bash
npm run build
npm run start
```

---

## 2. Project Structure

```
src/
  app/                  # Next.js pages (App Router)
    page.tsx            # Homepage
    services/           # Services & Pricing page
    memberships/        # Memberships page
    booking/            # Booking page (Calendly embed)
    specialty/          # Specialty Vehicles page
    gallery/            # Gallery / Before & After
    about/              # About page
    faq/                # FAQ page
    contact/            # Contact page
    service-area/       # Service Area page
    policies/           # Policies page
    thank-you/          # Post-booking Thank You page
    founding-month/     # Founding Month Reservations (toggle in siteSettings.ts)

  components/
    layout/             # Header, Footer, MobileStickyBar
    sections/           # Page-level sections (Hero, Pricing, etc.)
    ui/                 # Reusable UI components (AnimateIn, BookingCTA, etc.)

  config/               # All editable data — START HERE for updates
    siteSettings.ts     # Phone, email, hours, SEO, deposits, flags
    bookingLinks.ts     # All Calendly/Cal.com booking URLs
    pricing.ts          # All pricing data
    serviceDurations.ts # Service time estimates
    faqs.ts             # FAQ content
    navigation.ts       # Nav items and footer links
```

---

## 3. Deploying to Vercel

1. Push the project to a GitHub repository (or GitLab/Bitbucket).
2. Go to [vercel.com](https://vercel.com) and create an account.
3. Click **New Project** → Import your repository.
4. Vercel will auto-detect Next.js. Keep default settings.
5. Click **Deploy**.
6. Your site will be live on a `.vercel.app` URL in ~2 minutes.

To redeploy after changes: just push to your connected Git branch.

---

## 4. Updating Contact Info

Open `src/config/siteSettings.ts` and update:

```ts
export const siteSettings = {
  phone: '864-XXX-XXXX',        // Your real phone number
  email: 'hello@havendetailing.com', // Your real email
  address: 'Greenville, SC',
  ...
};
```

All phone, email, call, and text links across the entire site will update automatically.

---

## 5. Updating Pricing

All pricing lives in `src/config/pricing.ts`.

Each service has pricing for 4 vehicle classes:
- `small` — Coupe, sedan, small hatchback
- `medium` — Crossover, small SUV, wagon
- `large` — Truck, large SUV, minivan
- `xlSpecialty` — Escalade, Suburban, lifted truck, exotics, Sprinter

To update a price:

```ts
maintenanceWash: {
  small: 95,
  medium: 110,
  large: 125,
  xlSpecialty: 150,
},
```

Membership pricing, add-ons, RV, boat, fleet, and aircraft pricing are all in the same file with clear labels.

---

## 6. Updating Service Durations

Open `src/config/serviceDurations.ts`.

Each service has durations by vehicle class in minutes:

```ts
maintenanceWash: {
  small: 60,
  medium: 60,
  large: 75,
  xlSpecialty: 90,
},
```

Use these when creating event types in Calendly or Cal.com.

---

## 7. Updating Booking Links

Open `src/config/bookingLinks.ts`.

This file controls every booking button on the site:

```ts
export const bookingLinks = {
  general: 'YOUR_MAIN_BOOKING_LINK',
  quote: 'YOUR_QUOTE_FORM_LINK',
  membership: 'YOUR_MEMBERSHIP_BOOKING_LINK',
  services: {
    maintenanceWash: {
      small: 'YOUR_SERVICE_SPECIFIC_LINK',
      medium: 'YOUR_SERVICE_SPECIFIC_LINK',
      ...
    },
    ...
  },
};
```

If a service-specific link is missing, the site falls back to the general booking link automatically.

**Workflow:**
1. Build your event types in Calendly or Cal.com (see below).
2. Copy each event type's link.
3. Paste into `bookingLinks.ts`.
4. Deploy.

---

## 8. Connecting Calendly

### Why the site uses Calendly
The HAVEN website displays booking buttons and an embedded calendar. Calendly handles actual availability, calendar conflict prevention, confirmations, reminders, rescheduling, and Stripe payments.

### Setup Steps

1. Create a Calendly account at [calendly.com](https://calendly.com).
2. Connect your Google Calendar or Outlook Calendar in **Calendar Connections**.
3. Set your default availability to **Monday–Saturday, 8:00 AM–6:00 PM**.
4. For each service + vehicle class combination, create a new **Event Type**:
   - Example: "Maintenance Wash — Small (60 min)"
   - Example: "Full Detail — Large (5 hrs)"
5. Set the correct **duration** for each event type (use `serviceDurations.ts` as reference).
6. Add a **30-minute buffer** after each event (see Section 13).
7. Add **Intake Questions** to each event type (see Section 22).
8. Connect **Stripe** inside Calendly for deposit collection (see Section 10).
9. Turn on **Confirmation Emails** (see Section 16).
10. Set a **24-hour reminder** (see Section 15).
11. Copy each event type's scheduling link.
12. Paste into `src/config/bookingLinks.ts`.
13. Test every button on the website.

### Embedding the Calendar (Booking Page)

The `/booking` page uses an inline Calendly embed. To set your embed URL:

In `src/app/booking/page.tsx`, find:
```tsx
const CALENDLY_EMBED_URL = 'YOUR_CALENDLY_EMBED_URL';
```

Replace with your Calendly scheduling URL, e.g.:
```
https://calendly.com/your-username
```

---

## 9. Connecting Cal.com

Cal.com is a self-hosted or cloud alternative to Calendly with similar features.

1. Create an account at [cal.com](https://cal.com).
2. Connect your calendar in **Calendar Settings**.
3. Set availability to Monday–Saturday, 8:00 AM–6:00 PM.
4. Create Event Types for each service + vehicle class.
5. Set duration and buffer time for each.
6. Connect Stripe via **Apps → Stripe**.
7. Add intake questions and reminder workflows.
8. Copy each event booking link and paste into `bookingLinks.ts`.

To embed Cal.com on the booking page, install the embed script and update the booking page accordingly. Cal.com has an embed builder at [cal.com/docs/embeds](https://cal.com/docs/embeds).

---

## 10. Connecting Stripe

### Via Calendly

1. In Calendly, go to **Integrations → Payment**.
2. Click **Stripe** and connect your Stripe account.
3. For each event type, enable **Collect Payment**.
4. Set the deposit amount:
   - Standard: $50
   - Premium/detail: $100
   - Ceramic/boat/RV/aircraft: $250+
5. Set the payment as a **deposit** with a note that it applies toward the total.

### Via Stripe Checkout (Manual)

If you prefer Stripe Checkout links instead of Calendly payments:
1. Create products in your [Stripe Dashboard](https://dashboard.stripe.com).
2. Create payment links for each deposit amount.
3. Paste links into `bookingLinks.ts` under `stripeDeposits` (add this object if needed).

**Never paste Stripe secret keys into any config file.** Only use public-facing payment links.

---

## 11. Setting Booking Deposits

Deposit amounts are configured in `src/config/siteSettings.ts`:

```ts
deposits: {
  standard: 50,    // Standard service deposits
  premium: 100,    // Full detail, premium reset
  specialty: 250,  // Ceramic, boat, RV, aircraft
},
```

These values are displayed in policy and booking copy across the site. The actual deposit collection happens inside Calendly/Cal.com + Stripe — update both places.

---

## 12. Creating Service-Specific Event Types

For the cleanest booking experience, create separate Calendly/Cal.com event types for major service + vehicle class combinations.

**Recommended event types:**

| Event Name | Duration |
|---|---|
| Maintenance Wash — Small | 60 min |
| Maintenance Wash — Medium | 60 min |
| Maintenance Wash — Large | 75 min |
| Maintenance Wash — XL / Specialty | 90 min |
| Exterior Detail — Small | 120 min |
| Exterior Detail — Medium | 135 min |
| Exterior Detail — Large | 150 min |
| Exterior Detail — XL / Specialty | 180 min |
| Interior Detail — Small | 120 min |
| Interior Detail — Medium | 150 min |
| Interior Detail — Large | 180 min |
| Interior Detail — XL / Specialty | 240 min |
| Full Detail — Small | 240 min |
| Full Detail — Medium | 270 min |
| Full Detail — Large | 300 min |
| Full Detail — XL / Specialty | 360 min |
| Premium Reset Detail — Small | 360 min |
| Premium Reset Detail — Medium | 420 min |
| Premium Reset Detail — Large | 480 min |
| Premium Reset Detail — XL / Specialty | 540 min |
| Paint Correction / Ceramic — All | Quote/Consultation link |
| RV / Boat / Aircraft | Quote/Consultation link |

**At minimum, start with:** one general booking link. The site is ready to add individual links anytime.

---

## 13. Setting 30-Minute Buffers

In Calendly:
1. Open each Event Type.
2. Go to **Duration** settings.
3. Under **Additional time**, add **30 minutes after event**.
4. Save.

In Cal.com:
1. Open each Event Type.
2. Go to **Advanced → Buffer Time**.
3. Set 30 minutes after event.
4. Save.

This ensures travel/cleanup time between appointments.

---

## 14. Setting Business Hours

In Calendly:
1. Go to **Availability → Schedule**.
2. Set Monday–Saturday: 8:00 AM–6:00 PM.
3. Set Sunday: Unavailable.
4. Set last available start time based on service duration (e.g., a 4-hour service should not start later than 2:00 PM).

In Cal.com:
1. Go to **Availability Settings**.
2. Configure Monday–Saturday, 8:00 AM–6:00 PM.

---

## 15. Setting Appointment Reminders

### In Calendly

1. Go to **Workflows** (requires Calendly Professional plan or higher).
2. Create a new workflow triggered by: **Before Event Starts**.
3. Set trigger: **1 Day Before**.
4. Action: **Send Email** to invitee.
5. Use the reminder copy below.
6. Apply this workflow to all event types.

**Optional:** Add a **Same-Day Reminder** 2–4 hours before the event.

### In Cal.com

1. Go to **Apps → Workflows** or **Event Types → Reminders**.
2. Create a reminder email at 24 hours before.

---

## 16. Setting Confirmation Emails

Calendly and Cal.com send confirmation emails automatically when a booking is made.

To customize:
1. Go to Event Type → **Notifications & Cancellation Policy**.
2. Edit the confirmation email content.
3. Add your HAVEN branding, contact info, and next steps.

Suggested confirmation subject:
```
Your HAVEN Detailing appointment is confirmed
```

---

## 17. Connecting a Domain

### Via Vercel

1. Go to your Vercel project → **Settings → Domains**.
2. Add your custom domain (e.g., `havendetailing.com`).
3. Follow Vercel's DNS instructions to point your domain to Vercel.
4. SSL is handled automatically.

### Update the Domain in the Codebase

After connecting your domain, update these files:

`src/app/sitemap.ts`:
```ts
const baseUrl = 'https://havendetailing.com';
```

`src/app/robots.ts`:
```ts
const baseUrl = 'https://havendetailing.com';
```

`src/app/layout.tsx` — update `metadataBase`:
```ts
metadataBase: new URL('https://havendetailing.com'),
```

---

## 18. Connecting Google Analytics & Search Console

### Google Analytics 4

1. Create a GA4 property at [analytics.google.com](https://analytics.google.com).
2. Get your **Measurement ID** (format: `G-XXXXXXXXXX`).
3. In `src/components/layout/AnalyticsPlaceholder.tsx`, replace the comment with the GA script tag or use a package like `next/third-parties` for Next.js GA integration.

### Google Search Console

1. Go to [search.google.com/search-console](https://search.google.com/search-console).
2. Add your domain.
3. Verify via DNS TXT record (recommended) or HTML tag.
4. Submit your sitemap: `https://havendetailing.com/sitemap.xml`.

---

## 19. Connecting the Contact / Quote Form

The contact form at `/contact` is pre-built. Connect a backend handler:

### Option A: Formspree (Easiest)

1. Create a free account at [formspree.io](https://formspree.io).
2. Create a new form and copy your form endpoint.
3. In `src/components/sections/ContactForm.tsx`, update the form action:

```ts
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';
```

### Option B: Resend

1. Install: `npm install resend`
2. Create an API route at `src/app/api/contact/route.ts`
3. Use Resend's SDK to send email on form submit.
4. Add `RESEND_API_KEY` as a Vercel environment variable.

### Option C: EmailJS

1. Create account at [emailjs.com](https://emailjs.com).
2. Get your Service ID, Template ID, and Public Key.
3. Install: `npm install @emailjs/browser`
4. Update the form submit handler in `ContactForm.tsx`.

---

## 20. Replacing Placeholder Images

Image placeholders are labeled throughout the site. To replace:

1. Add real images to `public/images/` (create this folder).
2. Use Next.js `<Image>` component for optimized loading:

```tsx
import Image from 'next/image';

<Image
  src="/images/your-photo.jpg"
  alt="Description for accessibility and SEO"
  width={800}
  height={600}
  className="rounded-xl object-cover"
/>
```

### Recommended Image Categories
- Exterior detail shots (clean, dramatic lighting)
- Interior detail shots (dashboard, seats, carpet)
- Action/process shots (foam, microfiber, polisher)
- Before/after comparisons
- Truck/SUV details
- Boat/RV details
- Service van/setup
- Greenville, SC location context

For placeholder images while building, use [Unsplash](https://unsplash.com) (search "car detailing").

### OG Image

Replace the placeholder OG image for social sharing:
1. Create a `1200x630px` image.
2. Save as `public/og-image.jpg`.
3. It will automatically appear when the site is shared on social media.

---

## 21. Enabling or Hiding Founding Month Reservations

The Founding Month Reservations page is controlled by a single flag:

In `src/config/siteSettings.ts`:

```ts
showFoundingMonth: false,  // Set to true to enable the page and nav link
```

When `false`:
- The `/founding-month` page redirects to the homepage.
- The nav link is hidden.
- The homepage section is hidden.

When `true`:
- The page is accessible.
- The nav link appears.
- The homepage section is visible.

---

## 22. Booking Questions Checklist

Add these intake questions to every event type in Calendly/Cal.com:

**Standard questions (all services):**
- Name *(auto-collected by Calendly)*
- Email *(auto-collected)*
- Phone number
- Service address
- Vehicle year, make, and model
- Vehicle class (Small / Medium / Large / XL / Specialty)
- Service selected
- Current vehicle condition (Clean / Moderate / Heavy / Very Heavy)
- Pet hair? (Yes / No / A little)
- Heavy stains? (Yes / No)
- Smoke or odor concerns? (Yes / No)
- Water available at location? (Yes / No / Not sure)
- Power available at location? (Yes / No / Not sure)
- Gate or access instructions (open text)
- Preferred communication method (Call / Text / Email)
- Notes (open text)
- Photo upload *(if supported by plan)*

**Quote-only / specialty services:**
- Vehicle/vessel/aircraft type
- Size or length
- Current condition details
- Desired service
- Photos if possible
- Preferred timeline
- Best contact method

---

## 23. Appointment Reminder Copy

Use this copy when setting up Calendly/Cal.com reminder workflows:

### Email Subject
```
Your HAVEN Detailing appointment is tomorrow
```

### Email Body
```
This is a reminder that your HAVEN Detailing appointment is scheduled for tomorrow.

Please make sure:
- The vehicle is accessible at the service location
- Personal valuables have been removed
- Water or power access is available if we discussed it
- Any gate codes or access instructions are ready

If anything has changed before your appointment, please reach out as soon as possible so we can adjust accordingly.

We look forward to seeing you tomorrow.

— HAVEN Detailing
[Phone]
[Email]
```

---

## Environment Variables

No private keys are stored in this codebase. All booking and payment links are public URLs.

If you add analytics, form handlers, or email services, store their API keys as Vercel environment variables:

In Vercel dashboard → Settings → Environment Variables:

| Variable | Example Value |
|---|---|
| `RESEND_API_KEY` | re_xxxxxxxxxxxx |
| `NEXT_PUBLIC_GA_ID` | G-XXXXXXXXXX |
| `FORMSPREE_ENDPOINT` | https://formspree.io/f/xxxx |

Never commit private API keys to your repository.

---

## Support

For questions about this codebase, refer to:
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Calendly Help](https://help.calendly.com)
- [Cal.com Docs](https://cal.com/docs)
- [Vercel Docs](https://vercel.com/docs)

---

*Built for HAVEN Detailing — Greenville, SC*
