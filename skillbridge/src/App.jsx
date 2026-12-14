import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import Spinner from './components/Spinner'

// Code splitting: every page is its own small file that the browser only
// downloads when the user opens that page (React.lazy + Suspense).
const Login = lazy(() => import('./pages/Login'))
const Register = lazy(() => import('./pages/Register'))
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'))
const ResetPassword = lazy(() => import('./pages/ResetPassword'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Discover = lazy(() => import('./pages/Discover'))
const StudentProfile = lazy(() => import('./pages/StudentProfile'))
const Profile = lazy(() => import('./pages/Profile'))
const EditProfile = lazy(() => import('./pages/EditProfile'))
const MySkills = lazy(() => import('./pages/MySkills'))
const BrowseSkills = lazy(() => import('./pages/BrowseSkills'))
const Friends = lazy(() => import('./pages/Friends'))
const Chat = lazy(() => import('./pages/Chat'))
const Exchanges = lazy(() => import('./pages/Exchanges'))
const Notifications = lazy(() => import('./pages/Notifications'))
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'))
const NotFound = lazy(() => import('./pages/NotFound'))

// Wraps a page so only logged-in users can open it
const secure = (page) => <ProtectedRoute>{page}</ProtectedRoute>

export default function App() {
  return (
    <Suspense fallback={<Spinner text="Loading page..." />}>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        <Route path="/dashboard" element={secure(<Dashboard />)} />
        <Route path="/discover" element={secure(<Discover />)} />
        <Route path="/discover/:id" element={secure(<StudentProfile />)} />
        <Route path="/profile" element={secure(<Profile />)} />
        <Route path="/profile/edit" element={secure(<EditProfile />)} />
        <Route path="/skills" element={secure(<MySkills />)} />
        <Route path="/browse-skills" element={secure(<BrowseSkills />)} />
        <Route path="/friends" element={secure(<Friends />)} />
        <Route path="/chat" element={secure(<Chat />)} />
        <Route path="/exchanges" element={secure(<Exchanges />)} />
        <Route path="/notifications" element={secure(<Notifications />)} />
        <Route path="/admin" element={secure(<AdminDashboard />)} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}
