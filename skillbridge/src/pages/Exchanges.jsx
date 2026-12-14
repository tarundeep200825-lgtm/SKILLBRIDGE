import { useState } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import PageState from '../components/PageState'
import Tabs from '../components/Tabs'
import ConfirmModal from '../components/ConfirmModal'
import ReviewModal from '../components/ReviewModal'
import useAsync from '../hooks/useAsync'
import { useToast } from '../context/ToastContext'
import {
  getExchanges, acceptExchange, rejectExchange, completeExchange,
  submitReview, cancelSentExchange
} from '../services/mockApi'

export default function Exchanges() {
  const { data, loading, error, reload, setData } = useAsync(getExchanges)
  const { showToast } = useToast()

  const [tab, setTab] = useState('incoming')
  const [busy, setBusy] = useState(false)
  const [toReject, setToReject] = useState(null)
  const [toCancel, setToCancel] = useState(null)
  const [toReview, setToReview] = useState(null)

  // One helper for every button: run the action, store the new data, show a toast
  const run = async (action, successMessage) => {
    setBusy(true)
    try {
      setData(await action())
      showToast(successMessage)
    } catch (err) {
      showToast(err.message, 'danger')
    }
    setBusy(false)
  }

  const tabs = data
    ? [
        { key: 'incoming', label: `Incoming (${data.incoming.length})` },
        { key: 'active', label: `Active (${data.active.length})` },
        { key: 'completed', label: `Completed (${data.completed.length})` },
        { key: 'sent', label: `Sent (${data.sent.length})` }
      ]
    : []

  return (
    <DashboardLayout>
      <h4 className="mb-3">Skill Exchanges</h4>

      <PageState loading={loading} error={error} onRetry={reload}>
        {data && (
          <>
            <Tabs tabs={tabs} active={tab} onChange={setTab} />

            {tab === 'incoming' && (
              <>
                {data.incoming.map((r) => (
                  <div className="card stat-card p-3 mb-2" key={r.id}>
                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                      <div>
                        <strong>{r.from}</strong> wants to learn <strong>{r.skill}</strong> from you
                        {r.message && <div className="text-muted small">"{r.message}"</div>}
                      </div>
                      <div className="d-flex gap-2">
                        <button className="btn btn-sm btn-primary" disabled={busy}
                          onClick={() => run(() => acceptExchange(r.id), `Accepted ${r.from}'s request`)}>
                          Accept
                        </button>
                        <button className="btn btn-sm btn-outline-secondary" onClick={() => setToReject(r)}>
                          Reject
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {data.incoming.length === 0 && <p className="text-muted">No incoming requests.</p>}
              </>
            )}

            {tab === 'active' && (
              <>
                {data.active.map((e) => (
                  <div className="card stat-card p-3 mb-2" key={e.id}>
                    <div className="d-flex justify-content-between align-items-center">
                      <div><strong>{e.skill}</strong> with {e.with} ({e.role})</div>
                      <button className="btn btn-sm btn-outline-primary" disabled={busy}
                        onClick={() => run(() => completeExchange(e.id), 'Marked as completed. Leave a review!')}>
                        Mark Complete
                      </button>
                    </div>
                  </div>
                ))}
                {data.active.length === 0 && <p className="text-muted">No active exchanges.</p>}
              </>
            )}

            {tab === 'completed' && (
              <>
                {data.completed.map((e) => (
                  <div className="card stat-card p-3 mb-2" key={e.id}>
                    <div className="d-flex justify-content-between align-items-center">
                      <div><strong>{e.skill}</strong> with {e.with} ({e.role})</div>
                      {e.reviewed ? (
                        <span className="badge bg-success">Reviewed</span>
                      ) : (
                        <button className="btn btn-sm btn-outline-secondary" onClick={() => setToReview(e)}>
                          Leave Review
                        </button>
                      )}
                    </div>
                  </div>
                ))}
                {data.completed.length === 0 && <p className="text-muted">No completed exchanges yet.</p>}
              </>
            )}

            {tab === 'sent' && (
              <>
                {data.sent.map((r) => (
                  <div className="card stat-card p-3 mb-2" key={r.id}>
                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                      <div>
                        You asked <strong>{r.to}</strong> to teach you <strong>{r.skill}</strong>
                        <div className="text-muted small">In return you offer: {r.offer}</div>
                      </div>
                      <div className="d-flex align-items-center gap-2">
                        <span className="badge bg-warning text-dark">{r.status}</span>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => setToCancel(r)}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {data.sent.length === 0 && <p className="text-muted">You have not sent any requests. Try Browse Skills.</p>}
              </>
            )}
          </>
        )}
      </PageState>

      {toReject && (
        <ConfirmModal
          title="Reject request"
          message={`Reject ${toReject.from}'s request for ${toReject.skill}?`}
          confirmText="Reject"
          loading={busy}
          onConfirm={async () => {
            await run(() => rejectExchange(toReject.id), 'Request rejected')
            setToReject(null)
          }}
          onCancel={() => setToReject(null)}
        />
      )}

      {toCancel && (
        <ConfirmModal
          title="Cancel request"
          message={`Cancel your request to ${toCancel.to} for ${toCancel.skill}?`}
          confirmText="Cancel request"
          loading={busy}
          onConfirm={async () => {
            await run(() => cancelSentExchange(toCancel.id), 'Request cancelled')
            setToCancel(null)
          }}
          onCancel={() => setToCancel(null)}
        />
      )}

      {toReview && (
        <ReviewModal
          exchange={toReview}
          saving={busy}
          onClose={() => setToReview(null)}
          onSubmit={async (rating, text) => {
            await run(() => submitReview(toReview.id, rating, text), 'Review submitted. Thank you!')
            setToReview(null)
          }}
        />
      )}
    </DashboardLayout>
  )
}
