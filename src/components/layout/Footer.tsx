import Link from 'next/link'
import { Phone, Mail, MapPin, Instagram, Clock } from 'lucide-react'
import { siteSettings } from '@/config/siteSettings'
import { footerLinks } from '@/config/navigation'
import { bookingLinks } from '@/config/bookingLinks'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-haven-graphite border-t border-haven-border mt-24 pb-24 lg:pb-0">
      {/* Top section */}
      <div className="max-w-8xl mx-auto px-5 md:px-8 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-5">
              <span className="haven-wordmark text-haven-white text-xl tracking-[0.2em] block">HAVEN</span>
              <span className="text-haven-muted text-[9px] tracking-[0.25em] uppercase" style={{ fontFamily: 'var(--font-dm-sans)' }}>
                Detailing
              </span>
            </Link>
            <p className="text-haven-silver text-sm leading-relaxed mb-6 max-w-xs">
              Premium mobile detailing for Greenville, SC and Upstate South Carolina. We come to you.
            </p>

            {/* Contact */}
            <div className="flex flex-col gap-3 mb-6">
              <a
                href={`tel:${siteSettings.phone}`}
                className="flex items-center gap-2.5 text-haven-silver hover:text-haven-white transition-colors text-sm"
              >
                <Phone size={13} className="text-haven-accent flex-shrink-0" />
                {siteSettings.phoneDisplay}
              </a>
              <a
                href={`mailto:${siteSettings.email}`}
                className="flex items-center gap-2.5 text-haven-silver hover:text-haven-white transition-colors text-sm"
              >
                <Mail size={13} className="text-haven-accent flex-shrink-0" />
                {siteSettings.email}
              </a>
              <div className="flex items-start gap-2.5 text-haven-silver text-sm">
                <MapPin size={13} className="text-haven-accent flex-shrink-0 mt-0.5" />
                <span>Mobile service — {siteSettings.primaryCity} & Upstate SC</span>
              </div>
              <div className="flex items-start gap-2.5 text-haven-silver text-sm">
                <Clock size={13} className="text-haven-accent flex-shrink-0 mt-0.5" />
                <div>
                  <div>{siteSettings.hours.weekdays}</div>
                  <div>{siteSettings.hours.weekend}</div>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3">
              {siteSettings.social.instagram && (
                <a
                  href={siteSettings.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center border border-haven-border rounded-sm text-haven-silver hover:text-haven-white hover:border-haven-silver transition-all duration-200"
                  aria-label="Instagram"
                >
                  <Instagram size={15} />
                </a>
              )}
              {siteSettings.social.tiktok && (
                <a
                  href={siteSettings.social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center border border-haven-border rounded-sm text-haven-silver hover:text-haven-white hover:border-haven-silver transition-all duration-200"
                  aria-label="TikTok"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.17 8.17 0 0 0 4.77 1.52V6.73a4.85 4.85 0 0 1-1-.04z"/>
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-haven-white text-xs font-medium tracking-widest uppercase mb-5" style={{ fontFamily: 'var(--font-dm-sans)' }}>
              Services
            </h3>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-haven-silver hover:text-haven-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialty */}
          <div>
            <h3 className="text-haven-white text-xs font-medium tracking-widest uppercase mb-5" style={{ fontFamily: 'var(--font-dm-sans)' }}>
              Specialty
            </h3>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.specialty.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-haven-silver hover:text-haven-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-haven-white text-xs font-medium tracking-widest uppercase mb-5" style={{ fontFamily: 'var(--font-dm-sans)' }}>
              Company
            </h3>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-haven-silver hover:text-haven-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href={bookingLinks.general}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm w-full justify-center"
              >
                Book Now
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-haven-border">
        <div className="max-w-8xl mx-auto px-5 md:px-8 lg:px-12 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-haven-muted text-xs">
            © {currentYear} HAVEN Detailing. All rights reserved. Greenville, SC.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/policies" className="text-haven-muted hover:text-haven-silver text-xs transition-colors">
              Policies
            </Link>
            <Link href="/contact" className="text-haven-muted hover:text-haven-silver text-xs transition-colors">
              Contact
            </Link>
            <Link href="/service-area" className="text-haven-muted hover:text-haven-silver text-xs transition-colors">
              Service Area
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
