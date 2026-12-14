// Reusable form field: label + input/select/textarea + error message.
// Use it everywhere so every form looks and validates the same way.
//   <InputField label="Email" name="email" value={...} onChange={...} error={errors.email} />
//   <InputField as="select" ...><option>..</option></InputField>
//   <InputField as="textarea" rows="3" ... />
export default function InputField({
  label,
  name,
  type = 'text',
  as = 'input',
  value,
  onChange,
  error,
  placeholder,
  inputRef,
  children,
  ...rest
}) {
  const className = `${as === 'select' ? 'form-select' : 'form-control'} ${
    error ? 'is-invalid' : ''
  }`

  const props = { id: name, name, value, onChange, className, ref: inputRef, ...rest }

  return (
    <div className="mb-3">
      {label && (
        <label htmlFor={name} className="form-label">
          {label}
        </label>
      )}
      {as === 'select' && <select {...props}>{children}</select>}
      {as === 'textarea' && <textarea {...props} placeholder={placeholder} />}
      {as === 'input' && <input {...props} type={type} placeholder={placeholder} />}
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  )
}
