import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '../common/Button'
import './Hero.css'

/**
 * Hero Component
 *
 * Main hero section with headline, subheadline, and CTAs
 *
 * Props:
 * - title: Main headline
 * - subtitle: Subheadline
 * - primaryCTA: { text, link }
 * - secondaryCTA: { text, link } (optional)
 * - backgroundImage: Background image URL (optional)
 */

const Hero = ({ backgroundImage }) => {
  const { t } = useTranslation();
  return (
    <section className="hero" style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : {}}>
      <div className="hero-overlay"></div>
      <div className="container">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="hero-title">{t('hero.title')}</h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="hero-subtitle">{t('hero.subtitle')}</p>
          </motion.div>

          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link to='/contact'>
              <Button variant="primary" size="large">
                {t('hero.primaryCTA')}
              </Button>
            </Link>
            <Link to='/portfolio'>
              <Button variant="outline-light" size="large">
                {t('hero.secondaryCTA')}
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        <div className="scroll-arrow"></div>
      </motion.div>
    </section>
  )
}

export default Hero
