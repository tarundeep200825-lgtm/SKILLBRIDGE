import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import InputField from '../components/InputField'
import { useToast } from '../context/ToastContext'
import { validateRegister } from '../utils/validators'

export default function Register() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [form, setForm] = useState({
    name: '',
    rollNumber: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    document.title = 'Register - Skill Exchange'
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const found = validateRegister(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setLoading(true)
    // TODO: replace with real API call once backend is ready
    setTimeout(() => {
      setLoading(false)
      showToast('Account created! Please log in.')
      navigate('/login')
    }, 600)
  }

  return (
    <div className="auth-page">
      <div className="card auth-card shadow-sm">
        <div className="card-body p-4">
          <div className="avatar-fallback mx-auto mb-2">SE</div>
          <h3 className="auth-brand mb-1">Skill Exchange</h3>
          <p className="text-center text-muted small mb-4">Create your account</p>

          <form onSubmit={handleSubmit} noValidate>
            <InputField label="Full Name" name="name" value={form.name} onChange={handleChange} error={errors.name} />
            <InputField label="Roll Number" name="rollNumber" value={form.rollNumber} onChange={handleChange} error={errors.rollNumber} />
            <InputField label="College Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} />
            <InputField
              label="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              error={errors.password}
              placeholder="Min 6 characters, a letter and a number"
            />
            <InputField label="Confirm Password" name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />

            <button type="submit" className="btn btn-primary w-100" disabled={loading}>
              {loading ? 'Creating account...' : 'Register'}
            </button>
          </form>

          <p className="text-center mt-3 mb-0">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
