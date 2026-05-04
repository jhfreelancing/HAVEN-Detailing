'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'
import { bookingLinks } from '@/config/bookingLinks'
import { siteSettings } from '@/config/siteSettings'

const stagger = {
  container: {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.3,
      },
    },
  },
  item: {
    hidden: { opacity: 0, y: 28 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
    },
  },
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-haven-black">

      {/* Background image placeholder — replace src with real hero photo */}
      <div className="absolute inset-0 z-0">
        {/* Placeholder gradient simulating a dark automotive hero image */}
        <div
          className="w-full h-full"
          style={{
            background: `
              radial-gradient(ellipse 120% 80% at 70% 40%, rgba(28,35,48,0.85) 0%, transparent 60%),
              radial-gradient(ellipse 80% 60% at 20% 80%, rgba(10,10,11,0.9) 0%, transparent 50%),
              linear-gradient(165deg, #0A0A0B 0%, #111214 30%, #1a1e25 60%, #0c0f14 100%)
            `,
          }}
        />
        {/* When you have a real photo: */}
        {/*
        <Image
          src="/images/hero-car.jpg"
          alt="Premium mobile detailing in Greenville SC"
          fill
          priority
          className="object-cover"
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-haven-black via-haven-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-haven-black/80 to-transparent" />
        */}
      </div>

      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(240,241,243,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(240,241,243,0.5) 1px, transparent 1px)
          `,
          backgroundSize: '72px 72px',
        }}
      />

      {/* Accent glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-haven-accent/5 blur-3xl z-0 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-8xl mx-auto px-5 md:px-8 lg:px-12 pb-24 md:pb-32 pt-32 md:pt-0 md:min-h-screen md:flex md:flex-col md:justify-center">
        <motion.div
          variants={stagger.container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          {/* Eyebrow */}
          <motion.div variants={stagger.item} className="flex items-center gap-3 mb-8">
            <div className="w-8 h-px bg-haven-accent" />
            <span className="section-label">Greenville, SC · Mobile Detailing</span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            variants={stagger.item}
            className="cinzel text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-haven-white leading-[1.08] tracking-tight mb-8"
          >
            Premium Mobile
            <br />
            <span className="text-transparent bg-clip-text"
              style={{
                backgroundImage: 'linear-gradient(135deg, #F0F1F3 0%, #8A8E97 100%)',
              }}
            >
              Detailing.
            </span>
            <br />
            <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-haven-silver font-normal">
              Brought to your driveway.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={stagger.item}
            className="text-haven-silver text-lg md:text-xl leading-relaxed max-w-xl mb-10"
            style={{ fontFamily: 'var(--font-dm-sans)' }}
          >
            Professional detailing for daily drivers, luxury vehicles, trucks, boats,
            RVs, and specialty vehicles — with transparent pricing, easy online booking,
            and recurring care options.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={stagger.item} className="flex flex-wrap items-center gap-4">
            <motion.a
              href={bookingLinks.general}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary py-4 px-8 text-base"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              Book Now
              <ArrowRight size={16} className="opacity-70" />
            </motion.a>
            <Link
              href="/services"
              className="btn-secondary py-4 px-8 text-base"
            >
              View Services
            </Link>
            <a
              href={`tel:${siteSettings.phone}`}
              className="btn-ghost flex items-center gap-2 text-base"
            >
              <Phone size={15} />
              {siteSettings.phoneDisplay}
            </a>
          </motion.div>

          {/* Trust line */}
          <motion.div
            variants={stagger.item}
            className="flex items-center gap-6 mt-10 pt-10 border-t border-haven-border/50"
          >
            {[
              'We Come to You',
              'Transparent Pricing',
              'Easy Online Booking',
            ].map((point) => (
              <div key={point} className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-haven-accent flex-shrink-0" />
                <span className="text-haven-silver text-xs tracking-wide" style={{ fontFamily: 'var(--font-dm-sans)' }}>
                  {point}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-haven-muted text-[10px] tracking-widest uppercase" style={{ fontFamily: 'var(--font-dm-sans)' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-haven-muted to-transparent"
        />
      </motion.div>
    </section>
  )
}
