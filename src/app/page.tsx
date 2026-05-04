import type { Metadata } from 'next'
import HeroSection from '@/components/sections/HeroSection'
import HowItWorksSection from '@/components/sections/HowItWorksSection'
import HomePricingSection from '@/components/sections/HomePricingSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import ServiceAreaSection from '@/components/sections/ServiceAreaSection'
import TrustSection from '@/components/sections/TrustSection'
import HomeMembershipSection from '@/components/sections/HomeMembershipSection'
import SpecialtyPreviewSection from '@/components/sections/SpecialtyPreviewSection'
import FoundingMonthSection from '@/components/sections/FoundingMonthSection'
import HomeCTASection from '@/components/sections/HomeCTASection'
import { siteSettings } from '@/config/siteSettings'

export const metadata: Metadata = {
  title: 'HAVEN Detailing | Premium Mobile Detailing in Greenville, SC',
  description:
    'Premium mobile car detailing in Greenville, SC. Interior, exterior, full detail, ceramic coatings, memberships, boats, RVs, and specialty vehicles. We come to you.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <HowItWorksSection />
      <HomePricingSection />
      <HomeMembershipSection />
      <SpecialtyPreviewSection />
      <TestimonialsSection />
      {siteSettings.showFoundingMonth && <FoundingMonthSection />}
      <ServiceAreaSection />
      <HomeCTASection />
    </>
  )
}
