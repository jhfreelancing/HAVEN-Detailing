'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckCircle, Calendar, Bell, MessageSquare, Phone, ArrowRight } from 'lucide-react';
import AnimateIn from '@/components/ui/AnimateIn';
import Section from '@/components/ui/Section';
import { siteSettings } from '@/config/siteSettings';

const nextSteps = [
  {
    icon: CheckCircle,
    title: 'Booking Confirmed',
    description: 'Your appointment request has been submitted. You should receive a confirmation email shortly with your appointment details.',
  },
  {
    icon: Bell,
    title: 'Reminder on the Way',
    description: 'You\'ll receive a reminder the day before your appointment. Make sure your vehicle is accessible and personal valuables are removed.',
  },
  {
    icon: Calendar,
    title: 'Add to Your Calendar',
    description: 'Your confirmation email includes a calendar invite. Add it so your appointment is saved and visible.',
  },
  {
    icon: MessageSquare,
    title: 'Questions? Contact Us',
    description: 'If anything changes before your appointment, reach out via phone, text, or email and we\'ll take care of it.',
  },
];

export default function ThankYouPage() {
  return (
    <main className="pt-20 min-h-screen bg-haven-black">
      <Section>
        <div className="max-w-3xl mx-auto text-center py-12 md:py-20">
          {/* Checkmark */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
            className="w-20 h-20 rounded-full bg-haven-accent/10 border border-haven-accent/30 flex items-center justify-center mx-auto mb-8"
          >
            <CheckCircle className="w-10 h-10 text-haven-accent" />
          </motion.div>

          {/* Heading */}
          <AnimateIn delay={0.2}>
            <h1 className="font-cinzel text-4xl md:text-5xl font-bold text-haven-white mb-4">
              You're All Set
            </h1>
            <p className="text-haven-silver/70 text-lg leading-relaxed max-w-xl mx-auto mb-12">
              Thank you for booking with HAVEN Detailing. We look forward to taking care of your vehicle.
            </p>
          </AnimateIn>

          {/* Reminder message */}
          <AnimateIn delay={0.3}>
            <div className="card-surface rounded-2xl p-6 md:p-8 border border-haven-accent/20 bg-haven-accent/5 mb-12 text-left">
              <p className="text-haven-silver/50 text-xs uppercase tracking-widest mb-3 font-medium">
                Your Reminder Message
              </p>
              <p className="text-haven-white font-medium mb-1">
                📅 Your HAVEN Detailing appointment is tomorrow
              </p>
              <p className="text-haven-silver/70 text-sm leading-relaxed">
                Please make sure the vehicle is accessible at the service location, remove personal
                valuables, and let us know if anything has changed before your appointment.
              </p>
              <p className="text-haven-silver/40 text-xs mt-3">
                You'll receive this reminder automatically the day before your appointment.
              </p>
            </div>
          </AnimateIn>

          {/* Next Steps */}
          <AnimateIn delay={0.35}>
            <h2 className="font-cinzel text-2xl font-bold text-haven-white mb-6 text-left">
              Next Steps
            </h2>
          </AnimateIn>

          <div className="grid sm:grid-cols-2 gap-5 mb-12">
            {nextSteps.map((step, i) => (
              <AnimateIn key={step.title} delay={0.4 + i * 0.07}>
                <div className="card-surface rounded-xl p-5 border border-haven-graphite/50 text-left h-full">
                  <div className="w-9 h-9 rounded-lg bg-haven-accent/10 flex items-center justify-center mb-4">
                    <step.icon className="w-4 h-4 text-haven-accent" />
                  </div>
                  <h3 className="font-semibold text-haven-white mb-2 text-sm">{step.title}</h3>
                  <p className="text-haven-silver/60 text-xs leading-relaxed">{step.description}</p>
                </div>
              </AnimateIn>
            ))}
          </div>

          {/* Prepare Your Vehicle */}
          <AnimateIn delay={0.6}>
            <div className="card-surface rounded-2xl p-6 border border-haven-graphite/50 text-left mb-12">
              <h3 className="font-semibold text-haven-white mb-4">Before Your Appointment</h3>
              <ul className="space-y-2">
                {[
                  'Make sure the vehicle will be at the service location at your appointment time.',
                  'Remove any valuables, documents, or items you don\'t want moved.',
                  'If water or power access is required, have it accessible.',
                  'Provide gate codes or building access instructions in your booking notes.',
                  'If anything changes, contact us at least 24 hours in advance.',
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-sm text-haven-silver/70">
                    <span className="text-haven-accent mt-0.5 flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </AnimateIn>

          {/* Contact */}
          <AnimateIn delay={0.65}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <a
                href={`tel:${siteSettings.phone}`}
                className="btn-secondary inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" /> Call Us
              </a>
              <a
                href={`sms:${siteSettings.phone}`}
                className="btn-secondary inline-flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" /> Text Us
              </a>
              <a
                href={`mailto:${siteSettings.email}`}
                className="btn-secondary inline-flex items-center justify-center gap-2"
              >
                Email Us
              </a>
            </div>
          </AnimateIn>

          {/* Back home */}
          <AnimateIn delay={0.7}>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-haven-silver/60 text-sm hover:text-haven-white transition-colors"
            >
              ← Back to HAVEN Detailing
            </Link>
          </AnimateIn>
        </div>
      </Section>
    </main>
  );
}
