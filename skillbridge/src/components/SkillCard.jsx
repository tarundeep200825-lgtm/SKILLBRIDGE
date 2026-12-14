import { memo } from 'react'

// memo() means: only re-draw this card when its own props change.
// With many cards on screen, typing in the search box won't re-draw all of them.
function SkillCard({ skill, requested, onRequest }) {
  const isMine = skill.teacher === 'You'

  return (
    <div className="card stat-card p-3 h-100">
      <div className="d-flex justify-content-between">
        <h6>{skill.name}</h6>
        <span className="badge bg-primary">{skill.level}</span>
      </div>
      <div className="text-muted small mb-2">{skill.category}</div>
      <div className="small mb-3">Taught by {skill.teacher}</div>
      <button
        className="btn btn-outline-primary btn-sm mt-auto"
        disabled={requested || isMine}
        onClick={() => onRequest(skill)}
      >
        {isMine ? 'Your skill' : requested ? 'Request Sent' : 'Request Exchange'}
      </button>
    </div>
  )
}

export default memo(SkillCard)
