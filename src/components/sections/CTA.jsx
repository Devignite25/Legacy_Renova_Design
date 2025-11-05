import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '../common/Button'
import Section from '../common/Section'
import './CTA.css'

/**
 * CTA (Call to Action) Component
 *
 * Prominent call-to-action section
 *
 * Props:
 * - title: CTA title
 * - subtitle: CTA subtitle/description
 * - primaryButton: { text, link }
 * - secondaryButton: { text, link } (optional)
 * - background: 'primary' | 'dark' (default: 'primary')
 */

const CTA = ({
  title = 'Ready to Transform Your Space?',
  subtitle = 'Let\'s discuss your renovation project and bring your vision to life.',
  primaryButton = { text: 'Get a Free Quote', link: '/contact' },
  secondaryButton = { text: 'View Portfolio', link: '/portfolio' },
  background = 'primary',
}) => {
  return (
    <Section background={background} spacing="large">
      <div className="cta-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="cta-text"
        >
          <h2 className="cta-title">{title}</h2>
          <p className="cta-subtitle">{subtitle}</p>
        </motion.div>

        <motion.div
          className="cta-buttons"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link to={primaryButton.link}>
            <Button variant={background === 'primary' ? 'secondary' : 'primary'} size="large">
              {primaryButton.text}
            </Button>
          </Link>
          {secondaryButton && (
            <Link to={secondaryButton.link}>
              <Button variant="outline-light" size="large">
                {secondaryButton.text}
              </Button>
            </Link>
          )}
        </motion.div>
      </div>
    </Section>
  )
}

export default CTA
