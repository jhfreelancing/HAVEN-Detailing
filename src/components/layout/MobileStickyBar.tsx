'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Calendar } from 'lucide-react'
import { siteSettings } from '@/config/siteSettings'
import { bookingLinks } from '@/config/bookingLinks'

export default function MobileStickyBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          className="fixed bottom-0 left-0 right-0 z-50 lg:hidden"
        >
          <div className="bg-haven-graphite/98 backdrop-blur-xl border-t border-haven-border px-4 py-3 pb-safe">
            <div className="flex items-center gap-2 max-w-md mx-auto">
              <a
                href={`tel:${siteSettings.phone}`}
                className="flex-1 flex items-center justify-center gap-2 py-3 text-haven-silver border border-haven-border rounded-sm text-sm font-medium hover:text-haven-white hover:border-haven-silver transition-all duration-200 active:scale-95"
                style={{ fontFamily: 'var(--font-dm-sans)' }}
              >
                <Phone size={15} />
                Call
              </a>
              <a
                href={`sms:${siteSettings.phone}`}
                className="flex-1 flex items-center justify-center gap-2 py-3 text-haven-silver border border-haven-border rounded-sm text-sm font-medium hover:text-haven-white hover:border-haven-silver transition-all duration-200 active:scale-95"
                style={{ fontFamily: 'var(--font-dm-sans)' }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                Text
              </a>
              <a
                href={bookingLinks.general}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-[2] flex items-center justify-center gap-2 py-3 bg-haven-accent text-haven-white rounded-sm text-sm font-medium hover:bg-haven-accent-light transition-all duration-200 active:scale-95"
                style={{ fontFamily: 'var(--font-dm-sans)' }}
              >
                <Calendar size={15} />
                Book Now
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
