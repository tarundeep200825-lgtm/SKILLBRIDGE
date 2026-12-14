import { NavLink } from 'react-router-dom'
import { useNotificationStore } from '../store/notificationStore'

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/profile', label: 'My Profile' },
  { to: '/skills', label: 'My Skills' },
  { to: '/browse-skills', label: 'Browse Skills' },
  { to: '/discover', label: 'Discover Students' },
  { to: '/friends', label: 'Friends' },
  { to: '/chat', label: 'Chat' },
  { to: '/exchanges', label: 'Exchanges' },
  { to: '/notifications', label: 'Notifications' },
  { to: '/admin', label: 'Admin' }
]

export default function Sidebar() {
  // unread count comes from context, so it updates live on every page
  const unread = useNotificationStore((state) => state.unread)

  return (
    <div className="sidebar p-3">
      <h5 className="brand-gradient-text mb-4">Skill Exchange</h5>
      <nav className="d-flex flex-column gap-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            <span>{link.label}</span>
            {link.to === '/notifications' && unread > 0 && (
              <span className="sidebar-badge">{unread}</span>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
