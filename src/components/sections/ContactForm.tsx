'use client'

import { useState } from 'react'

// ============================================================
// Contact / Quote Form
//
// HOW TO CONNECT A REAL FORM HANDLER:
//
// Option 1 — Formspree (easiest, no backend needed):
//   1. Go to formspree.io and create a form.
//   2. Copy your form endpoint URL (e.g., https://formspree.io/f/XXXXXXXX).
//   3. Replace FORM_ENDPOINT below with your real URL.
//   4. Remove the mailto fallback and enable the fetch() call.
//
// Option 2 — Next.js Server Action:
//   1. Create a file: src/app/actions/sendQuote.ts
//   2. Add 'use server' and export an async function.
//   3. Use Nodemailer, Resend, or SendGrid to send the email.
//   4. Call the server action from the form's onSubmit.
//
// Option 3 — EmailJS (client-side, no backend):
//   1. Install: npm install @emailjs/browser
//   2. Set up a service at emailjs.com.
//   3. Replace the submit handler with emailjs.send().
//
// For now, the form falls back to mailto: which opens the
// user's email client. Replace this before going live.
// ============================================================

const FORM_ENDPOINT = '' // Replace with your Formspree URL or API endpoint

const serviceOptions = [
  'Maintenance Wash',
  'Exterior Detail',
  'Interior Detail',
  'Full Detail',
  'Premium Reset Detail',
  'Luxury / Exotic Detail',
  'Paint Correction',
  'Ceramic Coating',
  'Clay + Sealant',
  'Work Truck / Fleet',
  'RV Detailing',
  'Boat Detailing',
  'Aircraft Detailing',
  'Other / Not Sure',
]

const vehicleClasses = ['Small (coupe, sedan)', 'Medium (crossover, small SUV)', 'Large (truck, large SUV)', 'XL / Specialty', 'RV', 'Boat', 'Aircraft', 'Fleet / Multiple']

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')

    const form = e.currentTarget
    const data = new FormData(form)

    if (FORM_ENDPOINT) {
      // Real form handler
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' },
        })
        if (res.ok) {
          setStatus('sent')
          form.reset()
        } else {
          setStatus('error')
        }
      } catch {
        setStatus('error')
      }
    } else {
      // Fallback: open mailto with form data
      const name = data.get('name') as string
      const email = data.get('email') as string
      const service = data.get('service') as string
      const notes = data.get('notes') as string
      const subject = encodeURIComponent(`Quote Request from ${name}`)
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nNotes:\n${notes}\n\n(Submitted via havendetailing.com)`
      )
      window.location.href = `mailto:[EMAIL ADDRESS]?subject=${subject}&body=${body}`
      setStatus('sent')
    }
  }

  if (status === 'sent') {
    return (
      <div className="card-surface p-10 text-center">
        <div className="w-12 h-12 rounded-full bg-haven-accent/20 flex items-center justify-center mx-auto mb-5">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-haven-accent"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h3 className="cinzel text-haven-white text-xl mb-3">Message Received</h3>
        <p className="text-haven-silver text-sm">
          Thank you for reaching out. We'll review your request and follow up within 1 business day.
        </p>
      </div>
    )
  }

  const inputClass = 'w-full bg-haven-surface border border-haven-border rounded-sm px-4 py-3 text-haven-white text-sm placeholder-haven-muted focus:outline-none focus:border-haven-accent transition-colors duration-200'
  const labelClass = 'block text-haven-silver text-xs font-medium tracking-wide mb-1.5 uppercase'

  return (
    <form onSubmit={handleSubmit} className="card-surface p-6 md:p-8 space-y-5">
      <h3 className="cinzel text-haven-white text-lg mb-6">Quote Request</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className={labelClass}>Name *</label>
          <input type="text" id="name" name="name" required placeholder="Your name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email *</label>
          <input type="email" id="email" name="email" required placeholder="your@email.com" className={inputClass} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className={labelClass}>Phone</label>
          <input type="tel" id="phone" name="phone" placeholder="(555) 000-0000" className={inputClass} />
        </div>
        <div>
          <label htmlFor="contact-pref" className={labelClass}>Preferred Contact</label>
          <select id="contact-pref" name="contactPreference" className={inputClass}>
            <option value="">Select</option>
            <option>Phone call</option>
            <option>Text message</option>
            <option>Email</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="vehicle" className={labelClass}>Vehicle Year / Make / Model *</label>
        <input type="text" id="vehicle" name="vehicle" required placeholder="e.g., 2022 Ford F-150" className={inputClass} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="vehicle-class" className={labelClass}>Vehicle Class</label>
          <select id="vehicle-class" name="vehicleClass" className={inputClass}>
            <option value="">Select class</option>
            {vehicleClasses.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="service" className={labelClass}>Service Interested In *</label>
          <select id="service" name="service" required className={inputClass}>
            <option value="">Select a service</option>
            {serviceOptions.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="address" className={labelClass}>Service Address / Location *</label>
        <input type="text" id="address" name="address" required placeholder="Street address, city" className={inputClass} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="date" className={labelClass}>Preferred Date / Time</label>
          <input type="text" id="date" name="preferredDate" placeholder="e.g., Mon–Wed mornings" className={inputClass} />
        </div>
        <div>
          <label htmlFor="condition" className={labelClass}>Vehicle Condition</label>
          <select id="condition" name="condition" className={inputClass}>
            <option value="">Select</option>
            <option>Well maintained</option>
            <option>Average / light neglect</option>
            <option>Heavy neglect</option>
            <option>Severe / biohazard concern</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { id: 'pet-hair', label: 'Pet Hair?' },
          { id: 'stains', label: 'Heavy Stains?' },
          { id: 'smoke', label: 'Smoke / Odor?' },
          { id: 'water', label: 'Water Access?' },
        ].map((q) => (
          <div key={q.id}>
            <label htmlFor={q.id} className={labelClass}>{q.label}</label>
            <select id={q.id} name={q.id} className={inputClass}>
              <option value="">Select</option>
              <option>Yes</option>
              <option>No</option>
              <option>Not sure</option>
            </select>
          </div>
        ))}
      </div>

      <div>
        <label htmlFor="access" className={labelClass}>Gate / Access Instructions</label>
        <input type="text" id="access" name="access" placeholder="Gate code, parking instructions, etc." className={inputClass} />
      </div>

      <div>
        <label htmlFor="notes" className={labelClass}>Additional Notes</label>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          placeholder="Describe your vehicle condition, specific concerns, or anything else we should know..."
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* Photo upload placeholder */}
      <div>
        <label className={labelClass}>Photos (optional)</label>
        <div className="border border-dashed border-haven-border rounded-sm p-6 text-center text-haven-muted text-xs">
          Photo upload can be enabled via Formspree or by emailing photos to {' '}
          <a href="mailto:[EMAIL ADDRESS]" className="text-haven-accent hover:underline">[EMAIL ADDRESS]</a>
        </div>
      </div>

      <p className="text-haven-muted text-xs">
        * Required fields. Deposits are not collected through this form.
        Quote requests are reviewed within 1 business day.
      </p>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="btn-primary w-full justify-center py-3.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'sending' ? 'Sending...' : 'Send Quote Request'}
      </button>

      {status === 'error' && (
        <p className="text-red-400 text-sm text-center">
          Something went wrong. Please try again or email us directly at {' '}
          <a href={`mailto:${''}`} className="underline">[EMAIL ADDRESS]</a>.
        </p>
      )}
    </form>
  )
}
