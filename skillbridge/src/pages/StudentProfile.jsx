import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import DashboardLayout from '../components/DashboardLayout'
import PageState from '../components/PageState'
import RequestExchangeModal from '../components/RequestExchangeModal'
import useAsync from '../hooks/useAsync'
import { useToast } from '../context/ToastContext'
import { getStudentById, sendFriendRequest, hasRequested } from '../services/mockApi'
import { getInitials } from '../utils/authUser'

// Dynamic route: /discover/:id  (useParams reads the :id from the URL)
export default function StudentProfile() {
  const { id } = useParams()
  const { data: student, loading, error, reload, refresh } = useAsync(() => getStudentById(id))
  const { showToast } = useToast()
  const [selectedSkill, setSelectedSkill] = useState(null)
  const [, forceRender] = useState(0)

  const addFriend = async () => {
    try {
      await sendFriendRequest(student)
      await refresh()
      showToast(`Friend request sent to ${student.name}`)
    } catch (err) {
      showToast(err.message, 'danger')
    }
  }

  return (
    <DashboardLayout>
      <Link to="/discover" className="small">&larr; Back to Discover</Link>

      <PageState loading={loading} error={error} onRetry={reload}>
        {student && (
          <>
            <div className="card stat-card p-4 my-3">
              <div className="d-flex gap-3 align-items-center flex-wrap">
                <div className="avatar-fallback">{getInitials(student.name)}</div>
                <div className="flex-grow-1">
                  <h4 className="mb-1">{student.name}</h4>
                  <div className="text-muted">{student.branch} · Sem {student.semester}</div>
                  <div className="small">⭐ {student.rating} · {student.email}</div>
                </div>
                <button className="btn btn-primary"
                  disabled={student.isFriend || student.requested} onClick={addFriend}>
                  {student.isFriend ? 'Friends' : student.requested ? 'Request Sent' : 'Add Friend'}
                </button>
              </div>
            </div>

            <div className="card stat-card p-3">
              <h6 className="mb-3">Skills {student.name.split(' ')[0]} can teach</h6>
              {student.skills.map((skill) => (
                <div key={skill.id} className="d-flex justify-content-between align-items-center border-bottom py-2">
                  <div>
                    {skill.name} <span className="badge bg-primary ms-2">{skill.level}</span>
                    <span className="badge bg-light text-dark ms-1">{skill.category}</span>
                  </div>
                  <button className="btn btn-sm btn-outline-primary" disabled={hasRequested(skill)}
                    onClick={() => setSelectedSkill(skill)}>
                    {hasRequested(skill) ? 'Request Sent' : 'Request Exchange'}
                  </button>
                </div>
              ))}
              {student.skills.length === 0 && <p className="text-muted mb-0">No skills listed yet.</p>}
            </div>
          </>
        )}
      </PageState>

      {selectedSkill && (
        <RequestExchangeModal
          skill={selectedSkill}
          onClose={() => setSelectedSkill(null)}
          onSent={() => {
            setSelectedSkill(null)
            forceRender((n) => n + 1)
          }}
        />
      )}
    </DashboardLayout>
  )
}
