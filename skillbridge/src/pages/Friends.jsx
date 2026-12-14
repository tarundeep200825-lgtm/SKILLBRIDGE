import { useState } from 'react'
import { Link } from 'react-router-dom'
import DashboardLayout from '../components/DashboardLayout'
import PageState from '../components/PageState'
import Tabs from '../components/Tabs'
import ConfirmModal from '../components/ConfirmModal'
import useAsync from '../hooks/useAsync'
import { useToast } from '../context/ToastContext'
import {
  getFriendsData, acceptFriend, rejectFriend, removeFriend,
  sendFriendRequest, cancelFriendRequest
} from '../services/mockApi'

export default function Friends() {
  const { data, loading, error, reload, refresh } = useAsync(getFriendsData)
  const { showToast } = useToast()

  const [tab, setTab] = useState('friends')
  const [friendToRemove, setFriendToRemove] = useState(null)
  const [busy, setBusy] = useState(false)

  // One helper for every button: run the action, refresh the lists, show a toast
  const run = async (action, successMessage) => {
    setBusy(true)
    try {
      await action()
      await refresh()
      showToast(successMessage)
    } catch (err) {
      showToast(err.message, 'danger')
    }
    setBusy(false)
  }

  const confirmRemove = async () => {
    await run(() => removeFriend(friendToRemove.id), `${friendToRemove.name} removed from friends`)
    setFriendToRemove(null)
  }

  const tabs = data
    ? [
        { key: 'friends', label: `My Friends (${data.friends.length})` },
        { key: 'requests', label: `Requests (${data.requests.length})` },
        { key: 'suggested', label: 'Suggested' }
      ]
    : []

  return (
    <DashboardLayout>
      <h4 className="mb-3">Friends</h4>

      <PageState loading={loading} error={error} onRetry={reload}>
        {data && (
          <>
            <Tabs tabs={tabs} active={tab} onChange={setTab} />

            {tab === 'friends' && (
              <div className="row g-3">
                {data.friends.map((f) => (
                  <div className="col-md-4" key={f.id}>
                    <div className="card stat-card p-3 d-flex flex-row justify-content-between align-items-center">
                      <div>
                        <Link to={`/discover/${f.id}`} className="text-decoration-none">{f.name}</Link>
                        <div className="text-muted small">{f.branch}</div>
                      </div>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => setFriendToRemove(f)}>
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
                {data.friends.length === 0 && <p className="text-muted">No friends yet. Check the Suggested tab.</p>}
              </div>
            )}

            {tab === 'requests' && (
              <div className="row g-3">
                {data.requests.map((r) => (
                  <div className="col-md-4" key={r.id}>
                    <div className="card stat-card p-3">
                      <div>{r.name}</div>
                      <div className="text-muted small mb-2">{r.branch} · Sem {r.semester}</div>
                      <div className="d-flex gap-2">
                        <button className="btn btn-sm btn-primary" disabled={busy}
                          onClick={() => run(() => acceptFriend(r.id), `You are now friends with ${r.name}`)}>
                          Accept
                        </button>
                        <button className="btn btn-sm btn-outline-secondary" disabled={busy}
                          onClick={() => run(() => rejectFriend(r.id), 'Request rejected')}>
                          Reject
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {data.requests.length === 0 && <p className="text-muted">No pending requests.</p>}
              </div>
            )}

            {tab === 'suggested' && (
              <div className="row g-3">
                {data.suggested.map((s) => {
                  const sent = data.sentIds.includes(s.id)
                  return (
                    <div className="col-md-4" key={s.id}>
                      <div className="card stat-card p-3">
                        <Link to={`/discover/${s.id}`} className="text-decoration-none">{s.name}</Link>
                        <div className="text-muted small mb-2">{s.branch} · Sem {s.semester}</div>
                        {sent ? (
                          <button className="btn btn-sm btn-outline-secondary" disabled={busy}
                            onClick={() => run(() => cancelFriendRequest(s.id), 'Request cancelled')}>
                            Cancel Request
                          </button>
                        ) : (
                          <button className="btn btn-sm btn-outline-primary" disabled={busy}
                            onClick={() => run(() => sendFriendRequest(s), `Request sent to ${s.name}`)}>
                            Add Friend
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </>
        )}
      </PageState>

      {friendToRemove && (
        <ConfirmModal
          title="Remove friend"
          message={`Remove ${friendToRemove.name} from your friends?`}
          confirmText="Remove"
          loading={busy}
          onConfirm={confirmRemove}
          onCancel={() => setFriendToRemove(null)}
        />
      )}
    </DashboardLayout>
  )
}
