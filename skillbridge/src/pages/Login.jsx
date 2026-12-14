import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import InputField from '../components/InputField'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { validateLogin } from '../utils/validators'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const { showToast } = useToast()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const emailInputRef = useRef(null)

  // Direct DOM manipulation: set the browser tab title and move
  // keyboard focus into the email field as soon as this page loads,
  // instead of leaving the user to click into it themselves.
  useEffect(() => {
    document.title = 'Login - Skill Exchange'
    if (emailInputRef.current) {
      emailInputRef.current.focus()
    }
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' }) // clear that field's error while typing
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const found = validateLogin(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setLoading(true)
    // TODO: replace with real API call once backend is ready
    setTimeout(() => {
      login(form.email)
      showToast('Welcome back! Logged in successfully.')
      setLoading(false)
      navigate('/dashboard')
    }, 600)
  }

  return (
    <div className="auth-page login-page">
      <div className="login-page-overlay"></div>
      <div className="card auth-card auth-card-glass shadow-sm">
        <div className="card-body p-4">
          <div className="avatar-fallback mx-auto mb-2">SE</div>
          <h3 className="auth-brand mb-1">Skill Exchange</h3>
          <p className="text-center text-muted small mb-4">Login to your account</p>

          <form onSubmit={handleSubmit} noValidate>
            <InputField
              label="College Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              error={errors.email}
              inputRef={emailInputRef}
            />
            <InputField
              label="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              error={errors.password}
            />

            <div className="d-flex justify-content-between mb-3">
              <Link to="/forgot-password" className="small">
                Forgot password?
              </Link>
            </div>

            <button type="submit" className="btn btn-primary w-100" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <p className="text-center mt-3 mb-0">
            New here? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
