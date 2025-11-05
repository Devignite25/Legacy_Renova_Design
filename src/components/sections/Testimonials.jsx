import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion'
import { FaQuoteLeft, FaStar } from 'react-icons/fa'
import Card from '../common/Card'
import Section from '../common/Section'
import './Testimonials.css'

/**
 * Testimonials Component
 *
 * Displays customer testimonials in a grid
 *
 * Props:
 * - testimonials: Array of testimonial objects with { id, name, location, rating, text, image }
 * - title: Section title
 * - subtitle: Section subtitle
 */

const Testimonials = ({ testimonials = [] }) => {
  const { t } = useTranslation();
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <FaStar
        key={index}
        className={index < rating ? 'star-filled' : 'star-empty'}
      />
    ))
  }

  return (
    <Section background="dark" spacing="large">
      <div className="testimonials-header text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>{t('testimonials.title')}</h2>
          <div className="accent-line"></div>
          <p className="testimonials-subtitle">{t('testimonials.subtitle')}</p>
        </motion.div>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Card variant="dark" hover className="testimonial-card">
              <div className="quote-icon">
                <FaQuoteLeft />
              </div>
              <div className="testimonial-rating">{renderStars(testimonial.rating)}</div>
              <p className="testimonial-text">"{t(`testimonials.items.${testimonial.id}.text`)}"</p>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4 className="author-name">{testimonial.name}</h4>
                  <p className="author-location">{testimonial.location}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

export default Testimonials
