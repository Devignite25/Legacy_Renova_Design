import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Section from '../components/common/Section'
import Gallery from '../components/sections/Gallery'
import CTA from '../components/sections/CTA'
import { projects, categories } from '../data/projects'
import './Portfolio.css'

/**
 * Portfolio Page
 *
 * Full gallery of completed projects with filtering
 */

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [filteredProjects, setFilteredProjects] = useState(projects)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredProjects(projects)
    } else {
      setFilteredProjects(
        projects.filter((project) => project.category === selectedCategory)
      )
    }
  }, [selectedCategory])

  const allCategories = ['All', ...categories]

  return (
    <>
      {/* Hero Section */}
      <Section background="dark" spacing="large">
        <div className="portfolio-hero">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1>Our Portfolio</h1>
            <div className="accent-line"></div>
            <p className="portfolio-subtitle">
              Explore our completed renovation projects across Jacksonville
            </p>
          </motion.div>
        </div>
      </Section>

      {/* Filter Section */}
      <Section background="light" spacing="medium">
        <div className="portfolio-filters">
          <motion.div
            className="filter-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {allCategories.map((category) => (
              <button
                key={category}
                className={`filter-button ${
                  selectedCategory === category ? 'active' : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* Gallery */}
      <Gallery
        projects={filteredProjects}
        title={`${selectedCategory === 'All' ? 'All' : selectedCategory} Projects`}
        subtitle={`${filteredProjects.length} project${
          filteredProjects.length !== 1 ? 's' : ''
        } found`}
      />

      {/* CTA */}
      <CTA
        title="Let's Create Your Dream Space"
        subtitle="Ready to start your renovation project? Contact us for a free consultation and quote."
        primaryButton={{ text: 'Get a Quote', link: '/contact' }}
        secondaryCTA={{ text: 'Our Services', link: '/services' }}
      />
    </>
  )
}

export default Portfolio
