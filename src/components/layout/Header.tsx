'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, ChevronDown } from 'lucide-react'
import { navItems } from '@/config/navigation'
import { siteSettings } from '@/config/siteSettings'
import { bookingLinks } from '@/config/bookingLinks'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-haven-graphite/95 backdrop-blur-md border-b border-haven-border shadow-lg shadow-black/40'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-8xl mx-auto px-5 md:px-8 lg:px-12">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* Logo / Wordmark */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="flex flex-col leading-none">
                <span className="haven-wordmark text-haven-white text-lg md:text-xl tracking-[0.2em] group-hover:text-haven-light transition-colors duration-200">
                  HAVEN
                </span>
                <span className="text-haven-muted text-[9px] tracking-[0.25em] uppercase font-medium" style={{ fontFamily: 'var(--font-dm-sans)' }}>
                  Detailing
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-2 text-sm tracking-wide transition-colors duration-200 rounded-sm ${
                    pathname === item.href || pathname.startsWith(item.href + '/')
                      ? 'text-haven-white'
                      : 'text-haven-silver hover:text-haven-white'
                  }`}
                  style={{ fontFamily: 'var(--font-dm-sans)' }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={`tel:${siteSettings.phone}`}
                className="flex items-center gap-1.5 text-haven-silver hover:text-haven-white transition-colors duration-200 text-sm"
              >
                <Phone size={14} />
                <span style={{ fontFamily: 'var(--font-dm-sans)' }}>{siteSettings.phoneDisplay}</span>
              </a>
              <div className="w-px h-4 bg-haven-border" />
              <a
                href={bookingLinks.general}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm"
              >
                Book Now
              </a>
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 text-haven-silver hover:text-haven-white transition-colors duration-200"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed inset-0 z-40 bg-haven-graphite/98 backdrop-blur-xl lg:hidden"
            style={{ paddingTop: '4rem' }}
          >
            <div className="flex flex-col h-full px-6 py-8 overflow-y-auto">

              {/* Nav links */}
              <nav className="flex flex-col gap-1 mb-8">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                  >
                    <Link
                      href={item.href}
                      className={`block py-4 text-lg border-b border-haven-border/50 transition-colors duration-200 ${
                        pathname === item.href ? 'text-haven-white' : 'text-haven-silver hover:text-haven-white'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Mobile CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col gap-3 mt-auto pb-28"
              >
                <a
                  href={bookingLinks.general}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full justify-center py-4 text-base"
                >
                  Book Now
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={`tel:${siteSettings.phone}`}
                    className="btn-secondary justify-center py-3"
                  >
                    <Phone size={15} />
                    Call Us
                  </a>
                  <a
                    href={`sms:${siteSettings.phone}`}
                    className="btn-secondary justify-center py-3"
                  >
                    Text Us
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
