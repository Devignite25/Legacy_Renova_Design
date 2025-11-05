import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Section from '../components/common/Section'
import ServicesSection from '../components/sections/ServicesSection'
import CTA from '../components/sections/CTA'
import { services } from '../data/services'
import './Services.css'

/**
 * Services Page
 *
 * Detailed overview of all services offered
 */

const Services = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      {/* Hero Section */}
      <Section background="dark" spacing="large">
        <div className="services-hero">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1>Our Services</h1>
            <div className="accent-line"></div>
            <p className="services-hero-subtitle">
              Comprehensive renovation solutions for residential and commercial spaces
            </p>
          </motion.div>
        </div>
      </Section>

      {/* Services Grid */}
      <ServicesSection
        services={services}
        title="What We Offer"
        subtitle="From concept to completion, we handle every aspect of your renovation project"
      />

      {/* Process Section */}
      <Section background="light" spacing="large">
        <div className="process-section">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-center">Our Process</h2>
            <div className="accent-line"></div>
            <p className="process-subtitle text-center">
              A streamlined approach to bring your vision to life
            </p>
          </motion.div>

          <div className="process-steps">
            {[
              {
                number: '01',
                title: 'Consultation',
                description:
                  'We meet with you to discuss your vision, needs, and budget. Our team provides expert advice and initial design concepts.',
              },
              {
                number: '02',
                title: 'Design & Planning',
                description:
                  'Detailed planning and design phase where we create comprehensive plans, select materials, and finalize the project scope.',
              },
              {
                number: '03',
                title: 'Execution',
                description:
                  'Our skilled craftsmen bring the design to life with precision and care, maintaining clear communication throughout.',
              },
              {
                number: '04',
                title: 'Completion & Follow-up',
                description:
                  'Final walkthrough to ensure your complete satisfaction. We stand behind our work with warranties and ongoing support.',
              },
            ].map((step, index) => (
              <motion.div
                key={step.number}
                className="process-step"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="step-number">{step.number}</div>
                <div className="step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <CTA
        title="Ready to Get Started?"
        subtitle="Schedule a free consultation to discuss your renovation project and receive a detailed quote."
        primaryButton={{ text: 'Contact Us', link: '/contact' }}
        secondaryCTA={{ text: 'View Portfolio', link: '/portfolio' }}
      />
    </>
  )
}

export default Services
