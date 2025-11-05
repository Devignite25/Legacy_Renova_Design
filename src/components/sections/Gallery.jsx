import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes } from 'react-icons/fa'
import Section from '../common/Section'
import './Gallery.css'

/**
 * Gallery Component
 *
 * Image gallery with lightbox functionality
 *
 * Props:
 * - projects: Array of project objects with { id, image, title, category }
 * - title: Section title
 * - subtitle: Section subtitle
 * - showOnHome: Number of items to show (optional, default shows all)
 */

const Gallery = ({
  projects = [],
  title = 'Our Work',
  subtitle = 'Transforming spaces with precision and care',
  showOnHome,
}) => {
  const [selectedImage, setSelectedImage] = useState(null)

  const displayProjects = showOnHome ? projects.slice(0, showOnHome) : projects

  return (
    <>
      <Section background="white" spacing="large">
        <div className="gallery-header text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>{title}</h2>
            <div className="accent-line"></div>
            <p className="gallery-subtitle">{subtitle}</p>
          </motion.div>
        </div>

        <div className="gallery-grid">
          {displayProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className="gallery-item"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedImage(project)}
            >
              <div className="gallery-image-wrapper">
                <img src={project.image} alt={project.title} />
                <div className="gallery-overlay">
                  <div className="gallery-info">
                    <h4>{project.title}</h4>
                    {project.category && (
                      <span className="gallery-category">{project.category}</span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="lightbox-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close lightbox"
            >
              <FaTimes />
            </button>
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selectedImage.image} alt={selectedImage.title} />
              <div className="lightbox-info">
                <h3>{selectedImage.title}</h3>
                {selectedImage.category && <p>{selectedImage.category}</p>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Gallery
