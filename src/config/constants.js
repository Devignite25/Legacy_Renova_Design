/*
 * Application Configuration
 *
 * Centralized configuration for easy updates
 */

export const COMPANY_INFO = {
  name: 'Legacy Renova Design',
  tagline: 'Luxury & Quality Made Simple',
  email: 'legacyrenovadesign@gmail.com',
  phone: '904-338-3374',
  phoneDisplay: '(904) 338-3374',
  phoneLink: 'tel:+19043383374',
  location: {
    city: 'Jacksonville',
    state: 'Florida',
    stateShort: 'FL',
    address: '', // Add full address when available
  },
  hours: {
    weekdays: 'Monday - Friday: 8:00 AM - 6:00 PM',
    weekends: 'Saturday: 9:00 AM - 4:00 PM',
    sunday: 'Sunday: Closed',
  },
  social: {
    facebook: '', // Add when available
    instagram: '', // Add when available
    linkedin: '', // Add when available
    twitter: '', // Add when available
  },
}

export const FORM_CONFIG = {
  // Formspree endpoint for contact form
  formspreeEndpoint: 'https://formspree.io/f/xpwovpqo',
}

export const NAVIGATION_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/contact', label: 'Contact' },
]

export const SITE_METADATA = {
  title: 'Legacy Renova Design - Premium Renovations in Jacksonville, FL',
  description:
    'Transform your space with luxury renovation services in Jacksonville, Florida. Specializing in kitchen, bathroom, and full home renovations with premium craftsmanship.',
  keywords:
    'renovation, remodeling, Jacksonville, Florida, kitchen remodel, bathroom renovation, home improvement, luxury renovation, premium construction',
  author: 'Legacy Renova Design',
  url: '', // Add when custom domain is available
}
