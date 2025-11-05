import { useTranslation } from 'react-i18next';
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

const CTA = ({ background = 'primary' }) => {
  const { t } = useTranslation();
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
          <h2 className="cta-title">{t('cta.title')}</h2>
          <p className="cta-subtitle">{t('cta.subtitle')}</p>
        </motion.div>

        <motion.div
          className="cta-buttons"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link to='/contact'>
            <Button variant={background === 'primary' ? 'secondary' : 'primary'} size="large">
              {t('cta.primaryButton')}
            </Button>
          </Link>
          <Link to='/portfolio'>
            <Button variant="outline-light" size="large">
              {t('cta.secondaryButton')}
            </Button>
          </Link>
        </motion.div>
      </div>
    </Section>
  )
}

export default CTA
