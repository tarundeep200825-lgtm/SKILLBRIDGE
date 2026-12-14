import { useState } from 'react'
import { Link } from 'react-router-dom'
import InputField from '../components/InputField'
import { useToast } from '../context/ToastContext'
import { validateForgot } from '../utils/validators'

export default function ForgotPassword() {
  const { showToast } = useToast()
  const [form, setForm] = useState({ email: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ email: e.target.value })
    setErrors({})
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const found = validateForgot(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setLoading(true)
    // TODO: call backend to trigger EmailJS reset email
    setTimeout(() => {
      setLoading(false)
      setSent(true)
      showToast('Reset link sent. Check your inbox.')
    }, 600)
  }

  return (
    <div className="auth-page">
      <div className="card auth-card shadow-sm">
        <div className="card-body p-4">
          <div className="avatar-fallback mx-auto mb-2">SE</div>
          <h3 className="auth-brand mb-1">Skill Exchange</h3>
          <p className="text-center text-muted small mb-4">Reset your password</p>

          {sent ? (
            <div className="alert alert-success">
              If an account exists for {form.email}, a reset link has been sent.
              <div className="mt-2">
                {/* Demo only: a real app would open this link from the email */}
                <Link to="/reset-password/demo123">Open reset link (demo)</Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <InputField
                label="College Email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                error={errors.email}
              />
              <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                {loading ? 'Sending...' : 'Send Reset Link'}
              </button>
            </form>
          )}

          <p className="text-center mt-3 mb-0">
            <Link to="/login">Back to Login</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
