import { Link } from 'react-router-dom'
import DashboardLayout from '../components/DashboardLayout'
import PageState from '../components/PageState'
import useAsync from '../hooks/useAsync'
import { useAuth } from '../context/AuthContext'
import { getDashboard } from '../services/mockApi'

export default function Dashboard() {
  const { user } = useAuth()
  const { data, loading, error, reload } = useAsync(getDashboard)
  const firstName = user.name.split(' ')[0]

  return (
    <DashboardLayout>
      <h4 className="mb-4">Welcome back, {firstName}</h4>

      <PageState loading={loading} error={error} onRetry={reload}>
        {data && (
          <>
            <div className="row g-3 mb-4">
              <div className="col-md-4">
                <div className="card stat-card accent-indigo p-3">
                  <div className="text-muted small">Friends</div>
                  <div className="fs-3">{data.friends}</div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card stat-card accent-green p-3">
                  <div className="text-muted small">Completed Exchanges</div>
                  <div className="fs-3">{data.completedExchanges}</div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card stat-card accent-amber p-3">
                  <div className="text-muted small">Average Rating</div>
                  <div className="fs-3">{data.averageRating} / 5</div>
                </div>
              </div>
            </div>

            <div className="row g-3">
              <div className="col-md-8">
                <div className="card stat-card p-3 h-100">
                  <h6 className="mb-3">Recent Activity</h6>
                  <ul className="list-unstyled mb-0">
                    {data.activity.map((item, index) => (
                      <li key={index} className="mb-2">{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card stat-card p-3 h-100">
                  <h6 className="mb-3">Quick Look</h6>
                  <div className="mb-2">Active exchanges: <strong>{data.activeExchanges}</strong></div>
                  <div className="mb-3">Pending requests: <strong>{data.pendingRequests}</strong></div>
                  <Link to="/browse-skills" className="btn btn-primary btn-sm">Browse Skills</Link>
                </div>
              </div>
            </div>
          </>
        )}
      </PageState>
    </DashboardLayout>
  )
}
