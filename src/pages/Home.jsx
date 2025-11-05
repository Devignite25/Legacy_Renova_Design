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
      <Hero backgroundImage={getAssetPath('assets/logo.png')} />

      <ServicesSection services={services} />

      <Gallery projects={featuredProjects} showOnHome={6} />

      <Testimonials testimonials={featuredTestimonials} />

      <CTA />
    </>
  )
}

export default Home
