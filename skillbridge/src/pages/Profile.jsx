import { Link } from 'react-router-dom'
import DashboardLayout from '../components/DashboardLayout'
import PageState from '../components/PageState'
import useAsync from '../hooks/useAsync'
import { useAuth } from '../context/AuthContext'
import { getProfile } from '../services/mockApi'
import GithubCard from '../components/GithubCard'
import { getInitials } from '../utils/authUser'

export default function Profile() {
  const { user } = useAuth()
  const { data: profile, loading, error, reload } = useAsync(getProfile)

  return (
    <DashboardLayout>
      <div className="d-flex justify-content-between align-items-start mb-4">
        <h4>My Profile</h4>
        <Link to="/profile/edit" className="btn btn-outline-primary btn-sm">
          Edit Profile
        </Link>
      </div>

      <PageState loading={loading} error={error} onRetry={reload}>
        {profile && (
          <>
            <div className="card stat-card p-4 mb-4">
              <div className="d-flex gap-3 align-items-center mb-3">
                <div className="avatar-fallback">{getInitials(user.name)}</div>
                <div>
                  <h5 className="mb-1">{user.name}</h5>
                  <div className="text-muted small">
                    {profile.rollNumber} · {profile.branch} · Sem {profile.semester}
                  </div>
                  <div className="text-muted small">{user.email}</div>
                </div>
              </div>
              <p className="mb-0">{profile.aboutMe}</p>
            </div>

            <div className="row g-3 mb-4">
              <div className="col-md-6">
                <div className="card stat-card accent-indigo p-3 h-100">
                  <h6 className="mb-3">Skills I Can Teach</h6>
                  {profile.teachSkills.map((skill) => (
                    <div key={skill.id} className="d-flex justify-content-between mb-2">
                      <span>{skill.name}</span>
                      <span className="badge bg-primary">{skill.level}</span>
                    </div>
                  ))}
                  {profile.teachSkills.length === 0 && <p className="text-muted mb-0">No skills yet.</p>}
                </div>
              </div>

              <div className="col-md-6">
                <div className="card stat-card accent-amber p-3 h-100">
                  <h6 className="mb-3">Skills I Want to Learn</h6>
                  {profile.learnSkills.map((skill) => (
                    <div key={skill.id} className="d-flex justify-content-between mb-2">
                      <span>{skill.name}</span>
                      <span className="badge bg-secondary">{skill.level}</span>
                    </div>
                  ))}
                  {profile.learnSkills.length === 0 && <p className="text-muted mb-0">No skills yet.</p>}
                </div>
              </div>
            </div>

            <div className="row g-3">
              <div className="col-md-6">
                <div className="card stat-card accent-green p-3 h-100">
                  <h6 className="mb-3">Achievement Badges</h6>
                  <div className="d-flex flex-wrap gap-2">
                    {profile.badges.map((badge) => (
                      <span key={badge.id} className="badge bg-warning text-dark">
                        {badge.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card stat-card p-3 h-100">
                  <h6 className="mb-3">Reviews Received</h6>
                  {profile.reviews.map((r) => (
                    <div key={r.id} className="mb-2">
                      <strong>{r.by}</strong> <span className="text-warning">{'★'.repeat(r.rating)}</span>
                      <div className="small text-muted">{r.text}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <GithubCard />
          </>
        )}
      </PageState>
    </DashboardLayout>
  )
}
