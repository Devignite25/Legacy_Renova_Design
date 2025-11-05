import { useEffect } from 'react'
import Hero from '../components/sections/Hero'
import ServicesSection from '../components/sections/ServicesSection'
import Gallery from '../components/sections/Gallery'
import Testimonials from '../components/sections/Testimonials'
import CTA from '../components/sections/CTA'
import { services } from '../data/services'
import { featuredProjects } from '../data/projects'
import { featuredTestimonials } from '../data/testimonials'
import { getAssetPath } from '../utils/getAssetPath'

/**
 * Home Page
 *
 * Main landing page with hero, services, portfolio preview, and testimonials
 */

const Home = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Hero
        title="Transform Your Space with Luxury Renovation"
        subtitle="Premium craftsmanship and quality made simple. Jacksonville's trusted renovation experts."
        primaryCTA={{ text: 'Get a Free Quote', link: '/contact' }}
        secondaryCTA={{ text: 'View Our Work', link: '/portfolio' }}
        backgroundImage={getAssetPath('assets/logo.png')}
      />

      <ServicesSection
        services={services}
        title="Our Services"
        subtitle="Expert renovation solutions tailored to your needs"
      />

      <Gallery
        projects={featuredProjects}
        title="Featured Projects"
        subtitle="Transforming spaces with precision and care"
        showOnHome={6}
      />

      <Testimonials
        testimonials={featuredTestimonials}
        title="What Our Clients Say"
        subtitle="Trusted by homeowners across Jacksonville"
      />

      <CTA
        title="Ready to Transform Your Space?"
        subtitle="Let's discuss your renovation project and bring your vision to life."
        primaryButton={{ text: 'Get a Free Quote', link: '/contact' }}
        secondaryCTA={{ text: 'View Portfolio', link: '/portfolio' }}
      />
    </>
  )
}

export default Home
