import { useState } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import PageState from '../components/PageState'
import InputField from '../components/InputField'
import ConfirmModal from '../components/ConfirmModal'
import useAsync from '../hooks/useAsync'
import { useToast } from '../context/ToastContext'
import { SKILL_TYPES, SKILL_LEVELS } from '../data/mockData'
import { getMySkills, addMySkill, updateMySkill, deleteMySkill } from '../services/mockApi'
import { validateSkill } from '../utils/validators'

const emptyForm = { name: '', level: 'Beginner', category: 'Programming' }

export default function MySkills() {
  const { data: skills, loading, error, reload, setData } = useAsync(getMySkills)
  const { showToast } = useToast()

  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [editingId, setEditingId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [skillToDelete, setSkillToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const resetForm = () => {
    setForm(emptyForm)
    setErrors({})
    setEditingId(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const found = validateSkill(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSaving(true)
    try {
      if (editingId) {
        setData(await updateMySkill(editingId, form))
        showToast('Skill updated')
      } else {
        setData(await addMySkill(form))
        showToast('Skill added')
      }
      resetForm()
    } catch (err) {
      showToast(err.message, 'danger')
    }
    setSaving(false)
  }

  const startEdit = (skill) => {
    setEditingId(skill.id)
    setForm({ name: skill.name, level: skill.level, category: skill.category || 'Programming' })
    setErrors({})
  }

  const confirmDelete = async () => {
    setDeleting(true)
    try {
      setData(await deleteMySkill(skillToDelete.id))
      showToast(`"${skillToDelete.name}" deleted`)
      if (editingId === skillToDelete.id) resetForm()
    } catch (err) {
      showToast(err.message, 'danger')
    }
    setDeleting(false)
    setSkillToDelete(null)
  }

  return (
    <DashboardLayout>
      <h4 className="mb-4">My Skills</h4>

      <PageState loading={loading} error={error} onRetry={reload}>
        <div className="card stat-card p-3 mb-4">
          <h6 className="mb-3">{editingId ? 'Edit Skill' : 'Add a Skill'}</h6>
          <form className="row g-2" onSubmit={handleSubmit} noValidate>
            <div className="col-md-4">
              <InputField label="Skill Name" name="name" value={form.name} onChange={handleChange} error={errors.name} />
            </div>
            <div className="col-md-3">
              <InputField as="select" label="Skill Type" name="category" value={form.category} onChange={handleChange} error={errors.category}>
                {SKILL_TYPES.map((t) => <option key={t}>{t}</option>)}
              </InputField>
            </div>
            <div className="col-md-3">
              <InputField as="select" label="Level" name="level" value={form.level} onChange={handleChange} error={errors.level}>
                {SKILL_LEVELS.map((l) => <option key={l}>{l}</option>)}
              </InputField>
            </div>
            <div className="col-md-2 d-flex gap-2 align-items-start" style={{ paddingTop: '28px' }}>
              <button type="submit" className="btn btn-primary flex-grow-1" disabled={saving}>
                {saving ? 'Saving...' : editingId ? 'Save' : 'Add'}
              </button>
              {editingId && (
                <button type="button" className="btn btn-outline-secondary" onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="card stat-card p-3">
          <h6 className="mb-3">View My Skills ({skills ? skills.length : 0})</h6>
          {skills &&
            skills.map((skill) => (
              <div
                key={skill.id}
                className="d-flex justify-content-between align-items-center border-bottom py-2"
              >
                <div>
                  {skill.name} <span className="badge bg-primary ms-2">{skill.level}</span>
                  <span className="badge bg-light text-dark ms-1">{skill.category}</span>
                </div>
                <div className="d-flex gap-2">
                  <button className="btn btn-sm btn-outline-secondary" onClick={() => startEdit(skill)}>
                    Edit
                  </button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => setSkillToDelete(skill)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          {skills && skills.length === 0 && <p className="text-muted mb-0">No skills added yet.</p>}
        </div>
      </PageState>

      {skillToDelete && (
        <ConfirmModal
          title="Delete skill"
          message={`Are you sure you want to delete "${skillToDelete.name}"?`}
          loading={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setSkillToDelete(null)}
        />
      )}
    </DashboardLayout>
  )
}
