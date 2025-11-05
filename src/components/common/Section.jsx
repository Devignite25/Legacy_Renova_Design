import './Section.css'

/**
 * Section Component
 *
 * Wrapper for page sections with consistent spacing and layout
 *
 * Props:
 * - children: Section content
 * - className: Additional CSS classes
 * - id: Section ID for anchor links
 * - background: 'white' | 'light' | 'dark' | 'primary' (default: 'white')
 * - spacing: 'small' | 'medium' | 'large' (default: 'large')
 * - fullWidth: Boolean - full width without container (default: false)
 */

const Section = ({
  children,
  className = '',
  id,
  background = 'white',
  spacing = 'large',
  fullWidth = false,
  ...props
}) => {
  const sectionClass = `section section-bg-${background} section-spacing-${spacing} ${className}`

  return (
    <section id={id} className={sectionClass} {...props}>
      {fullWidth ? children : <div className="container">{children}</div>}
    </section>
  )
}

export default Section
