import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Pages inside this wrapper need a logged-in user, otherwise
// we send the visitor back to the login page.
export default function ProtectedRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}
