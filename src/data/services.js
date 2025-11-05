import {
  FaHome,
  FaUtensils,
  FaBath,
  FaPaintRoller,
  FaHammer,
  FaBuilding,
} from 'react-icons/fa'

/**
 * Services Data
 *
 * To modify services:
 * 1. Edit existing entries below
 * 2. Add new services by copying the structure
 * 3. Remove services by deleting the entry
 * 4. Change icons by importing different ones from react-icons/fa
 */

export const services = [
  {
    id: 'kitchen-remodeling',
    title: 'Kitchen Remodeling',
    description:
      'Transform your kitchen into a functional and beautiful space with custom cabinetry, modern appliances, and elegant finishes that reflect your style.',
    icon: FaUtensils,
    featured: true,
  },
  {
    id: 'bathroom-renovation',
    title: 'Bathroom Renovation',
    description:
      'Create your dream bathroom with luxurious fixtures, spa-like features, and thoughtful design that combines comfort with sophistication.',
    icon: FaBath,
    featured: true,
  },
  {
    id: 'full-home-renovation',
    title: 'Full Home Renovation',
    description:
      'Complete home transformations from concept to completion. We handle every detail to bring your vision of the perfect home to life.',
    icon: FaHome,
    featured: true,
  },
  {
    id: 'interior-painting',
    title: 'Interior Painting',
    description:
      'Professional interior painting services with premium finishes. Refresh your space with expert color consultation and flawless application.',
    icon: FaPaintRoller,
    featured: false,
  },
  {
    id: 'custom-carpentry',
    title: 'Custom Carpentry',
    description:
      'Handcrafted woodwork and custom carpentry solutions. From built-in shelving to custom trim, we create unique pieces that enhance your home.',
    icon: FaHammer,
    featured: false,
  },
  {
    id: 'commercial-renovation',
    title: 'Commercial Renovation',
    description:
      'Professional commercial renovation services for offices, retail spaces, and businesses. Minimize downtime while maximizing impact.',
    icon: FaBuilding,
    featured: false,
  },
]

// Featured services (shown on homepage)
export const featuredServices = services.filter((service) => service.featured)

// Get service by ID
export const getServiceById = (id) => services.find((service) => service.id === id)
