/**
 * Testimonials Data
 *
 * To modify testimonials:
 * 1. Edit existing testimonials below
 * 2. Add new testimonials by copying the structure
 * 3. Update names, locations, ratings, and text
 * 4. Remove testimonials by deleting entries
 *
 * Rating: 1-5 stars
 */

export const testimonials = [
  {
    id: 'testimonial-1',
    name: 'Sarah Johnson',
    location: 'Jacksonville, FL',
    rating: 5,
    text: 'Legacy Renova Design transformed our outdated kitchen into a stunning modern space. Their attention to detail and commitment to quality exceeded our expectations. Highly recommended!',
    featured: true,
  },
  {
    id: 'testimonial-2',
    name: 'Michael Rodriguez',
    location: 'Jacksonville Beach, FL',
    rating: 5,
    text: 'Professional, reliable, and talented. They renovated our master bathroom and the results are incredible. The team was courteous and completed the project on time and within budget.',
    featured: true,
  },
  {
    id: 'testimonial-3',
    name: 'Emily Chen',
    location: 'Ponte Vedra, FL',
    rating: 5,
    text: 'We hired Legacy Renova Design for a full home renovation and couldn\'t be happier. They listened to our vision and brought it to life with exceptional craftsmanship. True professionals!',
    featured: true,
  },
  {
    id: 'testimonial-4',
    name: 'David Thompson',
    location: 'Jacksonville, FL',
    rating: 5,
    text: 'From the initial consultation to the final walkthrough, everything was handled with professionalism. Our new kitchen is beautiful and functional. Thank you Legacy Renova Design!',
    featured: false,
  },
  {
    id: 'testimonial-5',
    name: 'Jennifer Martinez',
    location: 'Atlantic Beach, FL',
    rating: 5,
    text: 'The quality of work is outstanding. They renovated our guest bathroom and it looks like something out of a magazine. Very impressed with their work ethic and communication.',
    featured: false,
  },
  {
    id: 'testimonial-6',
    name: 'Robert Williams',
    location: 'Jacksonville, FL',
    rating: 5,
    text: 'Exceptional service from start to finish. The team was professional, clean, and delivered exactly what they promised. Our home office renovation turned out better than we imagined.',
    featured: false,
  },
]

// Featured testimonials (shown on homepage)
export const featuredTestimonials = testimonials.filter((testimonial) => testimonial.featured)

// Get testimonial by ID
export const getTestimonialById = (id) =>
  testimonials.find((testimonial) => testimonial.id === id)

// Get testimonials by rating
export const getTestimonialsByRating = (rating) =>
  testimonials.filter((testimonial) => testimonial.rating === rating)
