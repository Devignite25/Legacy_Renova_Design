import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaAward, FaUsers, FaHeart, FaCheckCircle } from 'react-icons/fa'
import Section from '../components/common/Section'
import Card from '../components/common/Card'
import CTA from '../components/sections/CTA'
import './About.css'

/**
 * About Page
 *
 * Company information, values, and story
 */

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const values = [
    {
      icon: <FaAward />,
      title: 'Quality Craftsmanship',
      description:
        'We take pride in delivering exceptional quality in every project, using premium materials and expert techniques.',
    },
    {
      icon: <FaUsers />,
      title: 'Customer Focused',
      description:
        'Your satisfaction is our priority. We listen to your needs and work closely with you throughout the entire process.',
    },
    {
      icon: <FaHeart />,
      title: 'Passion for Excellence',
      description:
        'Our team is passionate about creating beautiful spaces that exceed expectations and stand the test of time.',
    },
  ]

  const whyChooseUs = [
    'Licensed and insured professionals',
    'Years of experience in renovation',
    'Transparent pricing with no hidden fees',
    'Timely project completion',
    'Premium quality materials',
    'Personalized design consultation',
    'Clean and organized work sites',
    'Warranty on all work performed',
  ]

  return (
    <>
      {/* Hero Section */}
      <Section background="dark" spacing="large">
        <div className="about-hero">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1>About Legacy Renova Design</h1>
            <div className="accent-line"></div>
            <p className="about-subtitle">
              Transforming houses into dream homes across Jacksonville, Florida
            </p>
          </motion.div>
        </div>
      </Section>

      {/* Story Section */}
      <Section background="white" spacing="large">
        <div className="about-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-center">Our Story</h2>
            <div className="accent-line"></div>
            <div className="story-text">
              <p>
                Legacy Renova Design was founded with a simple mission: to make luxury
                renovation accessible and stress-free for homeowners in Jacksonville,
                Florida. We believe that everyone deserves a beautiful, functional space
                that reflects their unique style and needs.
              </p>
              <p>
                With years of experience in residential and commercial renovation, our
                team brings expertise, creativity, and dedication to every project. From
                small bathroom updates to complete home transformations, we approach each
                job with the same level of care and attention to detail.
              </p>
              <p>
                What sets us apart is our commitment to quality craftsmanship and customer
                satisfaction. We don't just renovate spaces—we build lasting relationships
                with our clients, ensuring that every project exceeds expectations and
                creates a legacy of excellence.
              </p>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Values Section */}
      <Section background="light" spacing="large">
        <div className="text-center mb-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Our Values</h2>
            <div className="accent-line"></div>
            <p className="section-subtitle">
              The principles that guide everything we do
            </p>
          </motion.div>
        </div>

        <div className="values-grid">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card variant="elevated" className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Why Choose Us Section */}
      <Section background="white" spacing="large">
        <div className="why-choose-us">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-center">Why Choose Legacy Renova Design</h2>
            <div className="accent-line"></div>
            <div className="why-grid">
              {whyChooseUs.map((reason, index) => (
                <motion.div
                  key={index}
                  className="why-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <FaCheckCircle className="check-icon" />
                  <span>{reason}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* CTA */}
      <CTA
        title="Let's Build Your Legacy Together"
        subtitle="Contact us today to discuss your renovation project and get a free quote."
        primaryButton={{ text: 'Get Started', link: '/contact' }}
        secondaryCTA={{ text: 'View Our Work', link: '/portfolio' }}
      />
    </>
  )
}

export default About
