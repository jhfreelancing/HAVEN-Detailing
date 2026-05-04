'use client'

import { useState } from 'react'
import type { Metadata } from 'next'
import AnimateIn from '@/components/ui/AnimateIn'
import Section from '@/components/ui/Section'
import { faqs } from '@/config/faqs'
import { bookingLinks } from '@/config/bookingLinks'
import { ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const categories = ['All', 'General', 'Booking', 'Services', 'Memberships', 'Specialty']

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [openId, setOpenId] = useState<string | null>(null)

  const filtered = activeCategory === 'All'
    ? faqs
    : faqs.filter((f) => f.category === activeCategory)

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 px-5 md:px-8 lg:px-12 bg-haven-graphite border-b border-haven-border">
        <div className="max-w-8xl mx-auto">
          <AnimateIn>
            <p className="section-label mb-4">Questions & Answers</p>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <h1 className="section-title mb-5">Frequently Asked Questions</h1>
          </AnimateIn>
          <AnimateIn delay={0.2}>
            <p className="section-subtitle max-w-2xl">
              Everything you need to know about booking, services, memberships, and specialty vehicles.
            </p>
          </AnimateIn>
        </div>
      </section>

      <Section narrow>
        {/* Category filter */}
        <AnimateIn className="mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-sm rounded-sm border transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-haven-accent border-haven-accent text-haven-white'
                    : 'bg-transparent border-haven-border text-haven-silver hover:border-haven-silver hover:text-haven-white'
                }`}
                style={{ fontFamily: 'var(--font-dm-sans)' }}
              >
                {cat}
              </button>
            ))}
          </div>
        </AnimateIn>

        {/* FAQ accordion */}
        <div className="space-y-2">
          {filtered.map((faq, i) => (
            <AnimateIn key={faq.id} delay={i * 0.03}>
              <div className="border border-haven-border rounded-sm overflow-hidden bg-haven-charcoal">
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between gap-4 px-5 md:px-6 py-4 text-left"
                >
                  <span className="text-haven-white text-sm md:text-base font-medium leading-snug pr-4">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openId === faq.id ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown size={18} className="text-haven-silver" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {openId === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 md:px-6 pb-5 pt-1 text-haven-silver text-sm leading-relaxed border-t border-haven-border/50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </AnimateIn>
          ))}
        </div>

        {/* CTA */}
        <AnimateIn delay={0.3} className="mt-12">
          <div className="card-surface p-8 text-center">
            <p className="text-haven-silver text-sm mb-5">Still have questions?</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href={bookingLinks.general} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Book Now
              </a>
              <a href={bookingLinks.quote} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Request a Quote
              </a>
            </div>
          </div>
        </AnimateIn>
      </Section>
    </>
  )
}
