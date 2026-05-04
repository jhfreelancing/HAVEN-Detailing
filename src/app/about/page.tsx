'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Shield, Star, MapPin, Clock, CheckCircle, Heart } from 'lucide-react';
import AnimateIn from '@/components/ui/AnimateIn';
import Section from '@/components/ui/Section';
import BookingCTA from '@/components/ui/BookingCTA';
import { siteSettings } from '@/config/siteSettings';

const values = [
  {
    icon: Shield,
    title: 'Honest Pricing',
    description: 'Every price is listed upfront. No surprise fees, no hidden charges. What you see is what you pay.',
  },
  {
    icon: Star,
    title: 'Premium Standards',
    description: 'Professional-grade products and techniques on every vehicle, every time — whether it\'s a daily driver or an exotic.',
  },
  {
    icon: MapPin,
    title: 'We Come to You',
    description: 'Mobile detailing means your car gets cleaned where it lives. No drop-off, no waiting rooms, no wasted time.',
  },
  {
    icon: Clock,
    title: 'Respect Your Time',
    description: 'Appointment reminders, clear scheduling, and no-guess pricing so you can plan your day around us — not the other way around.',
  },
  {
    icon: CheckCircle,
    title: 'Consistent Care',
    description: 'Recurring membership plans keep your vehicle in condition without you having to remember to book.',
  },
  {
    icon: Heart,
    title: 'Built for the Community',
    description: 'HAVEN is local to Greenville, SC. We\'re proud to serve families, professionals, and businesses across Upstate South Carolina.',
  },
];

const howItWorks = [
  { step: '01', title: 'Choose Your Service', desc: 'Browse our full menu of detailing services — from a quick maintenance wash to a full paint correction.' },
  { step: '02', title: 'Pick Your Time', desc: 'Book directly online through our scheduling system. Choose the date and time that works for you.' },
  { step: '03', title: 'Secure Your Appointment', desc: 'A deposit secures your spot and is applied to your final service total.' },
  { step: '04', title: 'We Come to You', desc: 'A HAVEN technician arrives at your home, office, or preferred location.' },
  { step: '05', title: 'Enjoy the Result', desc: 'Your vehicle is returned to you clean, detailed, and ready to go.' },
];

export default function AboutPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <Section className="bg-haven-black border-b border-haven-graphite/30">
        <div className="max-w-4xl mx-auto text-center py-16 md:py-24">
          <AnimateIn>
            <span className="text-haven-accent text-sm tracking-[0.2em] uppercase font-medium mb-4 block">
              About HAVEN
            </span>
            <h1 className="font-cinzel text-4xl md:text-6xl font-bold text-haven-white mb-6">
              Premium Mobile Detailing,<br />
              <span className="text-haven-silver">Built on Trust</span>
            </h1>
            <p className="text-haven-silver/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
              HAVEN Detailing was founded to bring a better standard of vehicle care to Greenville, SC —
              transparent pricing, professional results, and a service that comes to you.
            </p>
          </AnimateIn>
        </div>
      </Section>

      {/* Mission */}
      <Section className="bg-haven-charcoal/30">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center py-8">
          <AnimateIn direction="left">
            <div>
              <span className="text-haven-accent text-sm tracking-[0.2em] uppercase font-medium mb-4 block">
                Our Mission
              </span>
              <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-haven-white mb-6">
                Your vehicle, detailed where it sits.
              </h2>
              <div className="space-y-4 text-haven-silver/80 leading-relaxed">
                <p>
                  Most people don't love dropping their car off at a detailing shop, waiting hours, and then
                  paying more than they expected. HAVEN was built to fix all of that.
                </p>
                <p>
                  We come to your home or office, we price everything upfront, and we communicate clearly
                  before, during, and after every appointment. No guessing. No surprises. No hassle.
                </p>
                <p>
                  Whether you drive a daily commuter, a luxury vehicle, a family SUV, a pickup truck, or
                  a specialty vehicle, HAVEN provides the same premium level of care.
                </p>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn direction="right">
            <div className="card-surface rounded-2xl overflow-hidden aspect-[4/3] bg-haven-graphite/50 flex items-center justify-center border border-haven-graphite/50">
              <div className="text-center p-8">
                <div className="font-cinzel text-5xl font-bold text-haven-white mb-2">HAVEN</div>
                <div className="text-haven-silver/60 text-sm tracking-[0.3em] uppercase">Detailing</div>
                <div className="mt-6 text-haven-silver/40 text-xs">
                  [Brand photo placeholder]
                </div>
              </div>
            </div>
          </AnimateIn>
        </div>
      </Section>

      {/* Values */}
      <Section className="bg-haven-black">
        <div className="max-w-6xl mx-auto">
          <AnimateIn className="text-center mb-12">
            <span className="text-haven-accent text-sm tracking-[0.2em] uppercase font-medium mb-4 block">
              What We Stand For
            </span>
            <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-haven-white">
              The HAVEN Standard
            </h2>
          </AnimateIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <AnimateIn key={v.title} delay={i * 0.07}>
                <div className="card-surface rounded-xl p-6 h-full border border-haven-graphite/50 hover:border-haven-accent/30 transition-colors duration-300">
                  <div className="w-10 h-10 rounded-lg bg-haven-accent/10 flex items-center justify-center mb-4">
                    <v.icon className="w-5 h-5 text-haven-accent" />
                  </div>
                  <h3 className="font-semibold text-haven-white mb-2">{v.title}</h3>
                  <p className="text-haven-silver/70 text-sm leading-relaxed">{v.description}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </Section>

      {/* How It Works */}
      <Section className="bg-haven-charcoal/20">
        <div className="max-w-4xl mx-auto">
          <AnimateIn className="text-center mb-12">
            <span className="text-haven-accent text-sm tracking-[0.2em] uppercase font-medium mb-4 block">
              The Process
            </span>
            <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-haven-white">
              How It Works
            </h2>
          </AnimateIn>

          <div className="space-y-6">
            {howItWorks.map((step, i) => (
              <AnimateIn key={step.step} delay={i * 0.08}>
                <div className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-haven-accent/10 border border-haven-accent/20 flex items-center justify-center">
                    <span className="font-cinzel text-haven-accent font-bold text-sm">{step.step}</span>
                  </div>
                  <div className="pt-1">
                    <h3 className="font-semibold text-haven-white mb-1">{step.title}</h3>
                    <p className="text-haven-silver/70 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </Section>

      {/* Service Area */}
      <Section className="bg-haven-black border-t border-haven-graphite/30">
        <div className="max-w-4xl mx-auto text-center">
          <AnimateIn>
            <span className="text-haven-accent text-sm tracking-[0.2em] uppercase font-medium mb-4 block">
              Where We Serve
            </span>
            <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-haven-white mb-6">
              Greenville, SC & Surrounding Areas
            </h2>
            <p className="text-haven-silver/70 mb-8 text-lg">
              HAVEN Detailing serves Greenville and the surrounding Upstate South Carolina region.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {siteSettings.serviceAreas.map((area) => (
                <span key={area} className="px-4 py-2 rounded-full bg-haven-graphite/50 border border-haven-graphite text-haven-silver text-sm">
                  {area}
                </span>
              ))}
            </div>
            <Link href="/service-area" className="text-haven-accent hover:text-haven-white transition-colors text-sm underline underline-offset-4">
              View full service area details →
            </Link>
          </AnimateIn>
        </div>
      </Section>

      {/* Trust */}
      <Section className="bg-haven-charcoal/20">
        <div className="max-w-4xl mx-auto">
          <AnimateIn className="text-center mb-10">
            <h2 className="font-cinzel text-3xl font-bold text-haven-white">
              Professional & Insured
            </h2>
            <p className="text-haven-silver/70 mt-4 max-w-xl mx-auto">
              HAVEN Detailing operates as a licensed and insured mobile detailing business in Greenville, SC.
              {/* Update with actual credentials when available */}
            </p>
          </AnimateIn>

          <div className="grid sm:grid-cols-3 gap-6 text-center">
            {[
              { label: 'Mobile', sublabel: 'We come to you' },
              { label: 'Insured', sublabel: 'Professional coverage' },
              { label: 'Greenville, SC', sublabel: 'Locally operated' },
            ].map((item) => (
              <AnimateIn key={item.label}>
                <div className="card-surface rounded-xl p-6 border border-haven-graphite/50">
                  <div className="font-cinzel text-xl font-bold text-haven-white mb-1">{item.label}</div>
                  <div className="text-haven-silver/60 text-sm">{item.sublabel}</div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section className="bg-haven-black border-t border-haven-graphite/30">
        <div className="max-w-2xl mx-auto text-center">
          <AnimateIn>
            <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-haven-white mb-4">
              Ready to Experience HAVEN?
            </h2>
            <p className="text-haven-silver/70 mb-8">
              Book online in minutes. We handle the rest.
            </p>
            <BookingCTA size="lg" />
          </AnimateIn>
        </div>
      </Section>
    </main>
  );
}
