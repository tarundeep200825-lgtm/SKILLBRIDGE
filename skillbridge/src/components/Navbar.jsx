import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useTheme } from '../context/ThemeContext'
import { useNotificationStore } from '../store/notificationStore'
import { getInitials } from '../utils/authUser'
import { getSimulateError, setSimulateError, getNotifications } from '../services/mockApi'
import ConfirmModal from './ConfirmModal'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { showToast } = useToast()
  const { theme, toggleTheme } = useTheme()
  const unread = useNotificationStore((state) => state.unread)
  const navigate = useNavigate()

  const [askLogout, setAskLogout] = useState(false)
  const [demoError, setDemoError] = useState(getSimulateError())
  const [bellOpen, setBellOpen] = useState(false)
  const [latest, setLatest] = useState(null)

  const toggleBell = async () => {
    setBellOpen(!bellOpen)
    if (!bellOpen) {
      try {
        const all = await getNotifications()
        setLatest(all.slice(0, 5))
      } catch {
        setLatest([])
      }
    }
  }

  const toggleDemoError = (e) => {
    setSimulateError(e.target.checked)
    setDemoError(e.target.checked)
    showToast(
      e.target.checked
        ? 'Demo error ON: pages will now fail. Click Retry to see the error state.'
        : 'Demo error OFF',
      'info'
    )
  }

  const handleLogout = () => {
    logout()
    showToast('Logged out successfully', 'info')
    navigate('/login')
  }

  return (
    <nav className="navbar bg-body border-bottom px-4">
      <span className="navbar-brand mb-0 h5">SkillBridge</span>
      <div className="d-flex align-items-center gap-3">
        {/* Lets you demo the error + Retry state during the viva */}
        <div className="form-check form-switch mb-0" title="Makes every page fail so you can show the error state">
          <input className="form-check-input" type="checkbox" id="demoError" checked={demoError} onChange={toggleDemoError} />
          <label className="form-check-label small text-muted" htmlFor="demoError">Demo error</label>
        </div>

        <button className="btn btn-sm btn-outline-secondary" onClick={toggleTheme} aria-label="Toggle dark mode">
          {theme === 'light' ? '🌙' : '☀️'}
        </button>

        {/* Notification dropdown */}
        <div className="position-relative">
          <button className="btn btn-sm btn-outline-secondary position-relative" onClick={toggleBell} aria-label="Notifications">
            🔔
            {unread > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">{unread}</span>
            )}
          </button>
          {bellOpen && (
            <div className="dropdown-menu dropdown-menu-end show p-0 shadow" style={{ minWidth: 320 }}>
              <div className="px-3 py-2 border-bottom fw-semibold">Notifications</div>
              {latest === null && <div className="px-3 py-3 text-muted small">Loading...</div>}
              {latest && latest.length === 0 && <div className="px-3 py-3 text-muted small">Nothing yet.</div>}
              {latest &&
                latest.map((n) => (
                  <div key={n.id} className={`px-3 py-2 border-bottom small ${n.read ? '' : 'bg-body-tertiary fw-semibold'}`}>
                    {n.text}
                  </div>
                ))}
              <Link to="/notifications" className="d-block text-center py-2 small" onClick={() => setBellOpen(false)}>
                View all notifications
              </Link>
            </div>
          )}
        </div>

        <Link to="/profile" className="d-flex align-items-center gap-2 text-decoration-none text-body">
          <div className="avatar-fallback small avatar-glow">{getInitials(user.name)}</div>
          <span>{user.name}</span>
        </Link>
        <button className="btn btn-sm btn-outline-secondary" onClick={() => setAskLogout(true)}>
          Logout
        </button>
      </div>

      {askLogout && (
        <ConfirmModal
          title="Logout"
          message="Do you want to log out of Skill Exchange?"
          confirmText="Logout"
          variant="primary"
          onConfirm={handleLogout}
          onCancel={() => setAskLogout(false)}
        />
      )}
    </nav>
  )
}
