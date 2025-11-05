/**
 * Projects Data
 *
 * To modify projects:
 * 1. Replace placeholder images with your actual project photos
 * 2. Add new projects by copying the structure
 * 3. Update titles, categories, and descriptions
 * 4. Remove projects by deleting entries
 *
 * Image guidelines:
 * - Recommended size: 1200x900px (4:3 ratio)
 * - Format: JPG or PNG
 * - Place images in /public/assets/projects/ folder
 * - Reference as: /assets/projects/image-name.jpg
 */

export const projects = [
  {
    id: 'modern-kitchen-jacksonville',
    title: 'Modern Kitchen Renovation',
    category: 'Kitchen Remodeling',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1200&h=900&fit=crop',
    description: 'Complete kitchen transformation with custom cabinetry and quartz countertops',
    location: 'Jacksonville, FL',
    year: '2024',
    featured: true,
  },
  {
    id: 'luxury-bathroom-remodel',
    title: 'Luxury Master Bathroom',
    category: 'Bathroom Renovation',
    image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1200&h=900&fit=crop',
    description: 'Spa-inspired bathroom with walk-in shower and freestanding tub',
    location: 'Jacksonville, FL',
    year: '2024',
    featured: true,
  },
  {
    id: 'contemporary-living-room',
    title: 'Contemporary Living Space',
    category: 'Full Home Renovation',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=900&fit=crop',
    description: 'Open-concept living area with modern finishes and built-in entertainment center',
    location: 'Jacksonville, FL',
    year: '2024',
    featured: true,
  },
  {
    id: 'elegant-kitchen-redesign',
    title: 'Elegant Kitchen Redesign',
    category: 'Kitchen Remodeling',
    image: 'https://images.unsplash.com/photo-1556912167-f556f1f39faa?w=1200&h=900&fit=crop',
    description: 'Classic kitchen with marble countertops and custom cabinetry',
    location: 'Jacksonville, FL',
    year: '2023',
    featured: false,
  },
  {
    id: 'modern-bathroom-update',
    title: 'Modern Bathroom Update',
    category: 'Bathroom Renovation',
    image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=1200&h=900&fit=crop',
    description: 'Sleek bathroom renovation with floating vanity and designer tiles',
    location: 'Jacksonville, FL',
    year: '2023',
    featured: false,
  },
  {
    id: 'home-office-conversion',
    title: 'Home Office Conversion',
    category: 'Full Home Renovation',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=900&fit=crop',
    description: 'Professional home office with custom built-ins and thoughtful lighting',
    location: 'Jacksonville, FL',
    year: '2023',
    featured: false,
  },
  {
    id: 'outdoor-living-space',
    title: 'Outdoor Living Space',
    category: 'Full Home Renovation',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=900&fit=crop',
    description: 'Extended living with covered patio and outdoor kitchen',
    location: 'Jacksonville, FL',
    year: '2023',
    featured: false,
  },
  {
    id: 'master-bedroom-suite',
    title: 'Master Bedroom Suite',
    category: 'Full Home Renovation',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&h=900&fit=crop',
    description: 'Serene master suite with custom closet and ensuite bathroom',
    location: 'Jacksonville, FL',
    year: '2023',
    featured: false,
  },
  {
    id: 'guest-bathroom-refresh',
    title: 'Guest Bathroom Refresh',
    category: 'Bathroom Renovation',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1200&h=900&fit=crop',
    description: 'Bright and inviting guest bathroom with modern fixtures',
    location: 'Jacksonville, FL',
    year: '2023',
    featured: false,
  },
]

// Featured projects (shown on homepage)
export const featuredProjects = projects.filter((project) => project.featured)

// Get projects by category
export const getProjectsByCategory = (category) =>
  projects.filter((project) => project.category === category)

// Get project by ID
export const getProjectById = (id) => projects.find((project) => project.id === id)

// Get all unique categories
export const categories = [...new Set(projects.map((project) => project.category))]
