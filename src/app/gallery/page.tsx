'use client'

import { useState } from 'react'
import AnimateIn from '@/components/ui/AnimateIn'
import Section from '@/components/ui/Section'
import { bookingLinks } from '@/config/bookingLinks'
import { motion } from 'framer-motion'

const categories = ['All', 'Exterior', 'Interior', 'Paint', 'Specialty']

// Placeholder gallery items — replace src with real images
const galleryItems = [
  { id: 1, category: 'Exterior', title: 'Sedan — Full Exterior Detail', before: true, label: 'Before & After' },
  { id: 2, category: 'Interior', title: 'SUV — Interior Deep Clean', before: true, label: 'Before & After' },
  { id: 3, category: 'Paint', title: 'Coupe — 2-Year Ceramic Coating', before: false, label: 'After' },
  { id: 4, category: 'Exterior', title: 'Truck — Exterior Detail', before: true, label: 'Before & After' },
  { id: 5, category: 'Interior', title: 'Minivan — Pet Hair + Interior Detail', before: true, label: 'Before & After' },
  { id: 6, category: 'Paint', title: 'Luxury Sedan — Paint Correction', before: true, label: 'Before & After' },
  { id: 7, category: 'Specialty', title: 'Boat — Full Detail + Wax', before: true, label: 'Before & After' },
  { id: 8, category: 'Exterior', title: 'Exotic — Maintenance Wash', before: false, label: 'After' },
  { id: 9, category: 'Interior', title: 'Crossover — Smoke Odor Treatment', before: false, label: 'After' },
  { id: 10, category: 'Specialty', title: 'RV — Exterior Wash', before: true, label: 'Before & After' },
  { id: 11, category: 'Paint', title: 'Sports Car — 5-Year Ceramic', before: false, label: 'After' },
  { id: 12, category: 'Exterior', title: 'Large SUV — Full Detail', before: true, label: 'Before & After' },
]

const gradients = [
  'from-haven-graphite to-haven-steel',
  'from-haven-charcoal to-haven-graphite',
  'from-haven-surface to-haven-charcoal',
  'from-haven-steel to-haven-surface',
  'from-haven-graphite to-haven-charcoal',
  'from-haven-surface to-haven-steel',
]

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter((i) => i.category === activeCategory)

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 px-5 md:px-8 lg:px-12 bg-haven-graphite border-b border-haven-border">
        <div className="max-w-8xl mx-auto">
          <AnimateIn>
            <p className="section-label mb-4">Our Work</p>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <h1 className="section-title mb-5">Gallery</h1>
          </AnimateIn>
          <AnimateIn delay={0.2}>
            <p className="section-subtitle max-w-2xl">
              Real results from HAVEN Detailing clients across Greenville and Upstate SC.
              Photos will be added as the gallery grows.
            </p>
          </AnimateIn>
        </div>
      </section>

      <Section>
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

        {/* Gallery grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item, i) => (
            <AnimateIn key={item.id} delay={i * 0.05}>
              <motion.div
                className="group card-surface overflow-hidden cursor-pointer"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
              >
                {/* Image placeholder */}
                <div className={`relative h-56 bg-gradient-to-br ${gradients[i % gradients.length]} overflow-hidden`}>
                  {/* Placeholder for real before/after images */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center opacity-30">
                      <div className="w-12 h-12 border border-haven-border rounded-sm mx-auto mb-2 flex items-center justify-center">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                      </div>
                      <p className="text-xs">Photo coming soon</p>
                    </div>
                  </div>
                  {/* Label */}
                  <div className="absolute top-3 left-3">
                    <span className={`text-[10px] font-medium tracking-wider px-2 py-1 rounded-sm uppercase ${
                      item.before
                        ? 'bg-haven-accent/20 text-haven-accent border border-haven-accent/30'
                        : 'bg-haven-surface/80 text-haven-silver border border-haven-border'
                    }`}>
                      {item.label}
                    </span>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-haven-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-4">
                  <p className="text-haven-white text-sm font-medium">{item.title}</p>
                  <p className="text-haven-muted text-xs mt-1">{item.category}</p>
                </div>
              </motion.div>
            </AnimateIn>
          ))}
        </div>

        {/* CTA */}
        <AnimateIn delay={0.3} className="mt-12 text-center">
          <p className="text-haven-muted text-sm mb-5">
            Ready to see results like these for your vehicle?
          </p>
          <a href={bookingLinks.general} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Book Your Detail
          </a>
        </AnimateIn>
      </Section>
    </>
  )
}
