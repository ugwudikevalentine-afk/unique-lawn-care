export const businessConfig = {
  name: 'Oakline Outdoor Co. (Sample Concept)',
  tagline: 'Residential Landscaping & Hardscaping Concept Website',
  phoneDisplay: '(919) 555-0199',
  phone: 'tel:9195550199',
  email: 'hello@oaklineoutdoor.example',
  address: 'Raleigh-Durham, NC (Demo Concept)',
  hours: [
    { day: 'Mon - Fri', hours: '8:00 AM - 5:00 PM' },
    { day: 'Sat', hours: 'By Appointment' },
  ],
  serviceArea: ['Raleigh', 'Durham', 'Cary', 'Wake Forest', 'Apex'],
  serviceAreas: ['Raleigh', 'Durham', 'Cary', 'Wake Forest', 'Apex'],
  licenseInfo: 'Sample Website Template by Valentine',
  description: 'Sample residential landscaping website concept built by Valentine for Raleigh-Durham landscaping businesses.',
  seo: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://oakline-outdoor.vercel.app',
    defaultTitle: 'Oakline Outdoor Co. | Landscaping Concept Website',
    defaultDescription: 'Sample residential landscaping website concept built by Valentine for Raleigh-Durham landscaping businesses.',
  },
};