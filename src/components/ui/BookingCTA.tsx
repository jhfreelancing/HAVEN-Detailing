'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Calendar } from 'lucide-react'
import { bookingLinks } from '@/config/bookingLinks'

interface BookingCTAProps {
  label?: string
  href?: string
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  showIcon?: boolean
  className?: string
  external?: boolean
}

export default function BookingCTA({
  label = 'Book Now',
  href,
  variant = 'primary',
  size = 'md',
  showIcon = true,
  className = '',
  external = true,
}: BookingCTAProps) {
  const link = href || bookingLinks.general

  const sizeClasses = {
    sm: 'px-5 py-2.5 text-sm gap-1.5',
    md: 'px-7 py-3.5 text-sm gap-2',
    lg: 'px-9 py-4 text-base gap-2.5',
  }

  const variantClasses = {
    primary: 'bg-haven-accent text-haven-white hover:bg-haven-accent-light hover:shadow-lg hover:shadow-haven-accent/20',
    secondary: 'bg-haven-white text-haven-black hover:bg-haven-cream',
    outline: 'bg-transparent text-haven-white border border-haven-border hover:border-haven-silver',
  }

  return (
    <motion.a
      href={link}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`inline-flex items-center justify-center font-medium tracking-wide rounded-sm transition-all duration-200 ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      style={{ fontFamily: 'var(--font-dm-sans)', letterSpacing: '0.04em' }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
    >
      {showIcon && <Calendar size={size === 'sm' ? 13 : size === 'lg' ? 17 : 15} />}
      {label}
      {variant !== 'outline' && showIcon && <ArrowRight size={size === 'sm' ? 13 : 14} className="opacity-60" />}
    </motion.a>
  )
}
