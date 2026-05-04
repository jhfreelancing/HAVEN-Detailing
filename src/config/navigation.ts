// ============================================================
// HAVEN Detailing — Navigation Config
// Edit this file to update navigation links and structure.
// ============================================================

export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

export const navItems: NavItem[] = [
  { label: 'Services', href: '/services' },
  { label: 'Memberships', href: '/memberships' },
  { label: 'Specialty', href: '/specialty' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

export const footerLinks = {
  services: [
    { label: 'Maintenance Wash', href: '/services#maintenance-wash' },
    { label: 'Exterior Detail', href: '/services#exterior-detail' },
    { label: 'Interior Detail', href: '/services#interior-detail' },
    { label: 'Full Detail', href: '/services#full-detail' },
    { label: 'Premium Reset', href: '/services#premium-reset-detail' },
    { label: 'Luxury / Exotic', href: '/services#luxury-exotic-detail' },
    { label: 'Paint Protection', href: '/services#paint-protection' },
  ],
  specialty: [
    { label: 'Work Trucks & Fleet', href: '/specialty#fleet' },
    { label: 'RV Detailing', href: '/specialty#rv' },
    { label: 'Boat Detailing', href: '/specialty#boats' },
    { label: 'Aircraft Detailing', href: '/specialty#aircraft' },
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Service Area', href: '/service-area' },
    { label: 'Memberships', href: '/memberships' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Policies', href: '/policies' },
    { label: 'Contact', href: '/contact' },
  ],
}
