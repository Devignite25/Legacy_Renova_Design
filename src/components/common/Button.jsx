import './Button.css'

/**
 * Button Component
 *
 * Reusable button with multiple variants for consistent styling
 *
 * Props:
 * - variant: 'primary' | 'secondary' | 'outline' (default: 'primary')
 * - size: 'small' | 'medium' | 'large' (default: 'medium')
 * - children: Button text or content
 * - onClick: Click handler function
 * - type: 'button' | 'submit' | 'reset' (default: 'button')
 * - disabled: Boolean
 * - className: Additional CSS classes
 */

const Button = ({
  variant = 'primary',
  size = 'medium',
  children,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  ...props
}) => {
  const buttonClass = `btn btn-${variant} btn-${size} ${className}`

  return (
    <button
      type={type}
      className={buttonClass}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
