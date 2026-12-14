import { useState, useMemo } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import PageState from '../components/PageState'
import Tabs from '../components/Tabs'
import ConfirmModal from '../components/ConfirmModal'
import useAsync from '../hooks/useAsync'
import useDebounce from '../hooks/useDebounce'
import { useToast } from '../context/ToastContext'
import { getAdminOverview, toggleSuspendUser, deleteUser, resolveReport } from '../services/mockApi'

export default function AdminDashboard() {
  const { data, loading, error, reload, refresh } = useAsync(getAdminOverview)
  const { showToast } = useToast()

  const [tab, setTab] = useState('users')
  const [query, setQuery] = useState('')
  const [userToDelete, setUserToDelete] = useState(null)
  const [busy, setBusy] = useState(false)
  const debouncedQuery = useDebounce(query, 300)

  const run = async (action, message) => {
    setBusy(true)
    try {
      await action()
      await refresh()
      showToast(message)
    } catch (err) {
      showToast(err.message, 'danger')
    }
    setBusy(false)
  }

  // Only recalculated when the users list or the search text changes
  const visibleUsers = useMemo(() => {
    if (!data) return []
    const text = debouncedQuery.trim().toLowerCase()
    return data.users.filter((u) => (u.name + u.email).toLowerCase().includes(text))
  }, [data, debouncedQuery])

  const openReports = data ? data.reports.filter((r) => r.status === 'open').length : 0
  const maxExchanges = data ? Math.max(...data.monthly.map((m) => m.exchanges)) : 1

  const tabs = [
    { key: 'users', label: 'Users' },
    { key: 'reports', label: `Reports (${openReports})` },
    { key: 'stats', label: 'Statistics' }
  ]

  return (
    <DashboardLayout>
      <h4 className="mb-4">Admin Dashboard</h4>

      <PageState loading={loading} error={error} onRetry={reload}>
        {data && (
          <>
            <div className="row g-3 mb-4">
              {[
                ['Total Users', data.stats.totalUsers],
                ['Active Exchanges', data.stats.activeExchanges],
                ['Completed Exchanges', data.stats.completedExchanges],
                ['Open Reports', openReports]
              ].map(([label, value]) => (
                <div className="col-md-3" key={label}>
                  <div className="card stat-card p-3">
                    <div className="text-muted small">{label}</div>
                    <div className="fs-4">{value}</div>
                  </div>
                </div>
              ))}
            </div>

            <Tabs tabs={tabs} active={tab} onChange={setTab} />

            {tab === 'users' && (
              <div className="card stat-card p-3">
                <input className="form-control mb-3" placeholder="Search users by name or email..."
                  value={query} onChange={(e) => setQuery(e.target.value)} />
                <div className="table-responsive">
                  <table className="table align-middle">
                    <thead>
                      <tr><th>Name</th><th>Email</th><th>Status</th><th></th></tr>
                    </thead>
                    <tbody>
                      {visibleUsers.map((u) => (
                        <tr key={u.id}>
                          <td>{u.name}</td>
                          <td>{u.email}</td>
                          <td>
                            <span className={`badge ${u.status === 'active' ? 'bg-success' : 'bg-secondary'}`}>{u.status}</span>
                          </td>
                          <td className="text-end">
                            <button className="btn btn-sm btn-outline-secondary me-2" disabled={busy}
                              onClick={() => run(() => toggleSuspendUser(u.id),
                                u.status === 'active' ? `${u.name} suspended` : `${u.name} reactivated`)}>
                              {u.status === 'active' ? 'Suspend' : 'Reactivate'}
                            </button>
                            <button className="btn btn-sm btn-outline-danger" onClick={() => setUserToDelete(u)}>
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {visibleUsers.length === 0 && <p className="text-muted mb-0">No users found.</p>}
              </div>
            )}

            {tab === 'reports' && (
              <div className="card stat-card p-3">
                {data.reports.map((r) => (
                  <div key={r.id} className="d-flex justify-content-between align-items-center border-bottom py-2 flex-wrap gap-2">
                    <div>
                      <strong>{r.reportedUser}</strong>: {r.reason}
                      <div className="text-muted small">Reported by {r.by}</div>
                    </div>
                    {r.status === 'open' ? (
                      <div className="d-flex gap-2">
                        <button className="btn btn-sm btn-primary" disabled={busy}
                          onClick={() => run(() => resolveReport(r.id, 'resolved'), 'Report resolved')}>
                          Resolve
                        </button>
                        <button className="btn btn-sm btn-outline-secondary" disabled={busy}
                          onClick={() => run(() => resolveReport(r.id, 'dismissed'), 'Report dismissed')}>
                          Dismiss
                        </button>
                      </div>
                    ) : (
                      <span className="badge bg-secondary">{r.status}</span>
                    )}
                  </div>
                ))}
              </div>
            )}

            {tab === 'stats' && (
              <div className="card stat-card p-3">
                <h6 className="mb-3">Exchanges completed per month</h6>
                {/* Simple bar chart made only with Bootstrap progress bars */}
                {data.monthly.map((m) => (
                  <div key={m.month} className="d-flex align-items-center gap-2 mb-2">
                    <span style={{ width: 40 }}>{m.month}</span>
                    <div className="progress flex-grow-1" style={{ height: 18 }}>
                      <div className="progress-bar" style={{ width: `${(m.exchanges / maxExchanges) * 100}%` }}></div>
                    </div>
                    <span style={{ width: 30 }} className="text-end">{m.exchanges}</span>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </PageState>

      {userToDelete && (
        <ConfirmModal
          title="Delete user"
          message={`Delete ${userToDelete.name}? This cannot be undone.`}
          loading={busy}
          onConfirm={async () => {
            await run(() => deleteUser(userToDelete.id), `${userToDelete.name} deleted`)
            setUserToDelete(null)
          }}
          onCancel={() => setUserToDelete(null)}
        />
      )}
    </DashboardLayout>
  )
}
