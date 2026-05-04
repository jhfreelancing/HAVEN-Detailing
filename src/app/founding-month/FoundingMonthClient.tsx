'use client';

import { motion } from 'framer-motion';
import { Star, Calendar, Shield, ArrowRight } from 'lucide-react';
import AnimateIn from '@/components/ui/AnimateIn';
import Section from '@/components/ui/Section';
import BookingCTA from '@/components/ui/BookingCTA';
import { bookingLinks } from '@/config/bookingLinks';
import { siteSettings } from '@/config/siteSettings';

const perks = [
  { title: 'First-mover pricing', desc: 'Lock in your preferred time slot before we go fully public.' },
  { title: 'Priority scheduling', desc: 'Founding month clients get first access to available appointment slots.' },
  { title: 'Deposit refund guarantee', desc: 'If our launch threshold isn\'t reached, all reservation deposits are fully refunded.' },
  { title: 'No commitment beyond booking', desc: 'Reserve your spot with a standard deposit. No subscriptions required.' },
];

export default function FoundingMonthClient() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <Section className="bg-haven-black border-b border-haven-graphite/30">
        <div className="max-w-4xl mx-auto text-center py-16 md:py-24">
          <AnimateIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-haven-accent/10 border border-haven-accent/20 text-haven-accent text-sm font-medium mb-6">
              <Star className="w-4 h-4" />
              Founding Month Reservations
            </div>

            <h1 className="font-cinzel text-4xl md:text-6xl font-bold text-haven-white mb-6">
              Reserve Your Spot<br />
              <span className="text-haven-silver">Before We Launch</span>
            </h1>

            <p className="text-haven-silver/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-8">
              Reserve your preferred appointment for HAVEN Detailing's launch month.
              If the launch threshold is not reached, all reservation deposits will be refunded.
            </p>

            <motion.a
              href={bookingLinks.general}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary inline-flex items-center gap-2 text-lg px-8 py-4"
            >
              Reserve My Spot
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </AnimateIn>
        </div>
      </Section>

      {/* Perks */}
      <Section className="bg-haven-charcoal/20">
        <div className="max-w-4xl mx-auto">
          <AnimateIn className="text-center mb-10">
            <h2 className="font-cinzel text-3xl font-bold text-haven-white">
              Why Reserve Now
            </h2>
          </AnimateIn>

          <div className="grid sm:grid-cols-2 gap-6">
            {perks.map((perk, i) => (
              <AnimateIn key={perk.title} delay={i * 0.08}>
                <div className="card-surface rounded-xl p-6 border border-haven-graphite/50 hover:border-haven-accent/30 transition-colors duration-300">
                  <h3 className="font-semibold text-haven-white mb-2">{perk.title}</h3>
                  <p className="text-haven-silver/70 text-sm leading-relaxed">{perk.desc}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </Section>

      {/* How It Works */}
      <Section className="bg-haven-black">
        <div className="max-w-3xl mx-auto">
          <AnimateIn className="mb-8">
            <h2 className="font-cinzel text-3xl font-bold text-haven-white">How It Works</h2>
          </AnimateIn>
          <div className="space-y-5">
            {[
              { n: '01', t: 'Choose your service', d: 'Select the detailing service that fits your vehicle and needs.' },
              { n: '02', t: 'Reserve with a deposit', d: `A standard deposit secures your appointment slot. Deposits are applied to your final service total.` },
              { n: '03', t: 'Get confirmed', d: 'You\'ll receive a booking confirmation and a reminder before your appointment.' },
              { n: '04', t: 'We show up', d: 'HAVEN arrives at your location on launch day, ready to work.' },
            ].map((step) => (
              <AnimateIn key={step.n}>
                <div className="flex gap-5 items-start">
                  <div className="w-12 h-12 rounded-xl bg-haven-accent/10 border border-haven-accent/20 flex items-center justify-center flex-shrink-0">
                    <span className="font-cinzel text-haven-accent font-bold text-xs">{step.n}</span>
                  </div>
                  <div className="pt-1">
                    <h3 className="font-semibold text-haven-white mb-1">{step.t}</h3>
                    <p className="text-haven-silver/70 text-sm">{step.d}</p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </Section>

      {/* Refund guarantee */}
      <Section className="bg-haven-charcoal/20">
        <div className="max-w-3xl mx-auto">
          <AnimateIn>
            <div className="card-surface rounded-2xl p-8 border border-haven-accent/20 bg-haven-accent/5 flex gap-5 items-start">
              <Shield className="w-8 h-8 text-haven-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-cinzel text-xl font-bold text-haven-white mb-3">
                  Deposit Refund Guarantee
                </h3>
                <p className="text-haven-silver/80 leading-relaxed text-sm">
                  If HAVEN Detailing's launch threshold is not reached, all reservation deposits will be
                  fully refunded. Your commitment carries zero risk. We only move forward when we're
                  ready to deliver.
                </p>
              </div>
            </div>
          </AnimateIn>
        </div>
      </Section>

      {/* CTA */}
      <Section className="bg-haven-black border-t border-haven-graphite/30">
        <div className="max-w-2xl mx-auto text-center">
          <AnimateIn>
            <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-haven-white mb-4">
              Spots Are Limited
            </h2>
            <p className="text-haven-silver/70 mb-8">
              Reserve your preferred time now before our launch month fills up.
            </p>
            <motion.a
              href={bookingLinks.general}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary inline-flex items-center gap-2 text-lg px-8 py-4"
            >
              Reserve My Founding Month Spot
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </AnimateIn>
        </div>
      </Section>
    </main>
  );
}
