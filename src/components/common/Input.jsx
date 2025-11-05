import './Input.css'

/**
 * Input Component
 *
 * Reusable form input with consistent styling
 *
 * Props:
 * - type: Input type (text, email, tel, etc.)
 * - label: Input label text
 * - name: Input name attribute
 * - value: Input value
 * - onChange: Change handler function
 * - placeholder: Placeholder text
 * - required: Boolean
 * - error: Error message string
 * - className: Additional CSS classes
 * - rows: For textarea type (default: 5)
 * - as: 'input' | 'textarea' (default: 'input')
 */

const Input = ({
  type = 'text',
  label,
  name,
  value,
  onChange,
  placeholder,
  required = false,
  error = '',
  className = '',
  rows = 5,
  as = 'input',
  ...props
}) => {
  const inputClass = `input-field ${error ? 'input-error' : ''} ${className}`

  return (
    <div className="input-wrapper">
      {label && (
        <label htmlFor={name} className="input-label">
          {label}
          {required && <span className="required-mark">*</span>}
        </label>
      )}
      {as === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={inputClass}
          rows={rows}
          {...props}
        />
      ) : (
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={inputClass}
          {...props}
        />
      )}
      {error && <span className="input-error-message">{error}</span>}
    </div>
  )
}

export default Input
