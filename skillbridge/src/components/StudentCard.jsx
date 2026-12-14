import { memo } from 'react'
import { Link } from 'react-router-dom'

function StudentCard({ student, busy, onAddFriend }) {
  return (
    <div className="card stat-card p-3 h-100">
      <h6>{student.name}</h6>
      <div className="text-muted small mb-2">{student.branch} · Sem {student.semester}</div>
      <div className="mb-2">
        {student.teaches.map((skill) => (
          <span key={skill} className="badge bg-primary me-1">{skill}</span>
        ))}
      </div>
      <div className="small mb-2">⭐ {student.rating}</div>
      <div className="d-flex gap-2 mt-auto">
        <Link to={`/discover/${student.id}`} className="btn btn-sm btn-primary">View Profile</Link>
        <button
          className="btn btn-outline-primary btn-sm"
          disabled={student.isFriend || student.requested || busy}
          onClick={() => onAddFriend(student)}
        >
          {student.isFriend ? 'Friends' : student.requested ? 'Request Sent' : busy ? 'Sending...' : 'Add Friend'}
        </button>
      </div>
    </div>
  )
}

export default memo(StudentCard)
