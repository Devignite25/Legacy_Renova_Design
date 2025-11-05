import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa'
import Section from '../components/common/Section'
import Card from '../components/common/Card'
import Input from '../components/common/Input'
import Button from '../components/common/Button'
import { COMPANY_INFO, FORM_CONFIG } from '../config/constants'
import './Contact.css'

/**
 * Contact Page
 *
 * Contact form with Formspree integration and company information
 */

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [formStatus, setFormStatus] = useState('') // 'success', 'error', or ''
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setFormStatus('')

    try {
      const response = await fetch(FORM_CONFIG.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setFormStatus('success')
        setFormData({ name: '', email: '', phone: '', message: '' })
      } else {
        setFormStatus('error')
      }
    } catch (error) {
      setFormStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      {/* Hero Section */}
      <Section background="dark" spacing="large">
        <div className="contact-hero">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1>Contact Us</h1>
            <div className="accent-line"></div>
            <p className="contact-subtitle">
              Let's discuss your renovation project and bring your vision to life
            </p>
          </motion.div>
        </div>
      </Section>

      {/* Contact Content */}
      <Section background="white" spacing="large">
        <div className="contact-content">
          {/* Contact Form */}
          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card variant="elevated">
              <h2>Get a Free Quote</h2>
              <p className="form-description">
                Fill out the form below and we'll get back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="contact-form">
                <Input
                  type="text"
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Smith"
                  required
                />

                <Input
                  type="email"
                  label="Email Address"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                />

                <Input
                  type="tel"
                  label="Phone Number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(904) 123-4567"
                  required
                />

                <Input
                  as="textarea"
                  label="Project Details"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your renovation project..."
                  rows={6}
                  required
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="large"
                  disabled={isSubmitting}
                  className={isSubmitting ? 'loading' : ''}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>

                {formStatus === 'success' && (
                  <div className="form-message success">
                    Thank you! We've received your message and will contact you soon.
                  </div>
                )}

                {formStatus === 'error' && (
                  <div className="form-message error">
                    Something went wrong. Please try again or contact us directly.
                  </div>
                )}
              </form>
            </Card>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            className="contact-info-wrapper"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="contact-info-cards">
              <Card variant="bordered" className="info-card">
                <div className="info-icon">
                  <FaPhone />
                </div>
                <h3>Phone</h3>
                <a href={COMPANY_INFO.phoneLink}>{COMPANY_INFO.phoneDisplay}</a>
              </Card>

              <Card variant="bordered" className="info-card">
                <div className="info-icon">
                  <FaEnvelope />
                </div>
                <h3>Email</h3>
                <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
              </Card>

              <Card variant="bordered" className="info-card">
                <div className="info-icon">
                  <FaMapMarkerAlt />
                </div>
                <h3>Location</h3>
                <p>
                  {COMPANY_INFO.location.city}, {COMPANY_INFO.location.state}
                </p>
              </Card>

              <Card variant="bordered" className="info-card">
                <div className="info-icon">
                  <FaClock />
                </div>
                <h3>Business Hours</h3>
                <div className="hours-list">
                  <p>{COMPANY_INFO.hours.weekdays}</p>
                  <p>{COMPANY_INFO.hours.weekends}</p>
                  <p>{COMPANY_INFO.hours.sunday}</p>
                </div>
              </Card>
            </div>
          </motion.div>
        </div>
      </Section>
    </>
  )
}

export default Contact
