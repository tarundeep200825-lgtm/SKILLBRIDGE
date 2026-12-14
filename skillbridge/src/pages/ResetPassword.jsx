import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import InputField from '../components/InputField'
import { useToast } from '../context/ToastContext'
import { validateResetPassword } from '../utils/validators'

// Opened from the link in the reset email: /reset-password/:token
export default function ResetPassword() {
  const { token } = useParams()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [form, setForm] = useState({ password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validateResetPassword(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setLoading(true)
    // TODO: send { token, password } to the backend
    setTimeout(() => {
      setLoading(false)
      showToast('Password changed. Please log in.')
      navigate('/login')
    }, 600)
  }

  return (
    <div className="auth-page">
      <div className="card auth-card shadow-sm">
        <div className="card-body p-4">
          <div className="avatar-fallback mx-auto mb-2">SE</div>
          <h3 className="auth-brand mb-1">Skill Exchange</h3>
          <p className="text-center text-muted small mb-4">Choose a new password</p>
          <p className="text-center small text-muted">Reset code: {token}</p>

          <form onSubmit={handleSubmit} noValidate>
            <InputField label="New Password" name="password" type="password" value={form.password}
              onChange={handleChange} error={errors.password} />
            <InputField label="Confirm Password" name="confirmPassword" type="password" value={form.confirmPassword}
              onChange={handleChange} error={errors.confirmPassword} />
            <button type="submit" className="btn btn-primary w-100" disabled={loading}>
              {loading ? 'Saving...' : 'Reset Password'}
            </button>
          </form>

          <p className="text-center mt-3 mb-0"><Link to="/login">Back to Login</Link></p>
        </div>
      </div>
    </div>
  )
}
