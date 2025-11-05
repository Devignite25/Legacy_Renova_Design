import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion'
import Card from '../common/Card'
import Section from '../common/Section'
import './ServicesSection.css'

/**
 * Services Section Component
 *
 * Displays services in a grid layout
 *
 * Props:
 * - services: Array of service objects with { id, icon, title, description }
 * - title: Section title
 * - subtitle: Section subtitle
 */

const ServicesSection = ({ services = [] }) => {
  const { t } = useTranslation();
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <Section background="light" spacing="large">
      <div className="services-header text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>{t('services.title')}</h2>
          <div className="accent-line"></div>
          <p className="services-subtitle">{t('services.subtitle')}</p>
        </motion.div>
      </div>

      <motion.div
        className="services-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {services.map((service) => {
          const IconComponent = service.icon
          return (
            <motion.div key={service.id} variants={itemVariants}>
              <Card variant="elevated" hover className="service-card">
                <div className="service-icon">
                  <IconComponent />
                </div>
                <h3 className="service-title">{t(`services.items.${service.id}.title`)}</h3>
                <p className="service-description">{t(`services.items.${service.id}.description`)}</p>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>
    </Section>
  )
}

export default ServicesSection
