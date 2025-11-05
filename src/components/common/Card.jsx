import './Card.css'

/**
 * Card Component
 *
 * Reusable card container for content sections
 *
 * Props:
 * - children: Card content
 * - variant: 'default' | 'bordered' | 'elevated' | 'dark' (default: 'default')
 * - className: Additional CSS classes
 * - onClick: Optional click handler for clickable cards
 * - hover: Boolean - enable hover effect (default: false)
 */

const Card = ({
  children,
  variant = 'default',
  className = '',
  onClick,
  hover = false,
  ...props
}) => {
  const cardClass = `card card-${variant} ${hover ? 'card-hover' : ''} ${className}`

  return (
    <div className={cardClass} onClick={onClick} {...props}>
      {children}
    </div>
  )
}

export default Card
