import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function NotFound() {
  const { user } = useAuth()

  return (
    <div className="container text-center py-5">
      <h1 className="display-1">404</h1>
      <p className="text-muted">This page does not exist.</p>
      <Link to={user ? '/dashboard' : '/login'} className="btn btn-primary">
        {user ? 'Back to Dashboard' : 'Go to Login'}
      </Link>
    </div>
  )
}
