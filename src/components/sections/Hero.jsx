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

const Hero = ({
  title = 'Transform Your Space with Luxury Renovation',
  subtitle = 'Premium craftsmanship and quality made simple. Jacksonville\'s trusted renovation experts.',
  primaryCTA = { text: 'Get a Free Quote', link: '/contact' },
  secondaryCTA = { text: 'View Our Work', link: '/portfolio' },
  backgroundImage,
}) => {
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
            <h1 className="hero-title">{title}</h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="hero-subtitle">{subtitle}</p>
          </motion.div>

          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link to={primaryCTA.link}>
              <Button variant="primary" size="large">
                {primaryCTA.text}
              </Button>
            </Link>
            {secondaryCTA && (
              <Link to={secondaryCTA.link}>
                <Button variant="outline-light" size="large">
                  {secondaryCTA.text}
                </Button>
              </Link>
            )}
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
