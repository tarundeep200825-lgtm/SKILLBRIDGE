import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../components/DashboardLayout'
import PageState from '../components/PageState'
import InputField from '../components/InputField'
import useAsync from '../hooks/useAsync'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { getProfile, saveProfile } from '../services/mockApi'
import { validateProfile } from '../utils/validators'

// The page only loads the profile; the form itself is a separate component
// so its useState can start with the loaded values.
export default function EditProfile() {
  const { data: profile, loading, error, reload } = useAsync(getProfile)

  return (
    <DashboardLayout>
      <h4 className="mb-4">Edit Profile</h4>
      <PageState loading={loading} error={error} onRetry={reload}>
        {profile && <EditProfileForm profile={profile} />}
      </PageState>
    </DashboardLayout>
  )
}

function EditProfileForm({ profile }) {
  const navigate = useNavigate()
  const { user, updateName } = useAuth()
  const { showToast } = useToast()

  const [form, setForm] = useState({
    name: user.name,
    branch: profile.branch,
    semester: profile.semester,
    aboutMe: profile.aboutMe
  })
  const [errors, setErrors] = useState({})
  const [picturePreview, setPicturePreview] = useState(profile.profilePicture)
  const [teachSkills, setTeachSkills] = useState(profile.teachSkills)
  const [learnSkills, setLearnSkills] = useState(profile.learnSkills)
  const [newTeachSkill, setNewTeachSkill] = useState('')
  const [newLearnSkill, setNewLearnSkill] = useState('')
  const [saving, setSaving] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const handlePictureChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setPicturePreview(URL.createObjectURL(file))
      // TODO: upload the actual file to Cloudinary once backend is ready
    }
  }

  const addSkill = (text, list, setList, setText) => {
    if (text.trim().length < 2) {
      showToast('Skill name must be at least 2 characters', 'warning')
      return
    }
    setList([...list, { id: Date.now(), name: text.trim(), level: 'Beginner' }])
    setText('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const found = validateProfile(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSaving(true)
    try {
      await saveProfile(form, teachSkills, learnSkills)
      updateName(form.name.trim())
      showToast('Profile saved successfully')
      navigate('/profile')
    } catch (err) {
      showToast(err.message, 'danger')
      setSaving(false)
    }
  }

  const skillBox = (title, list, setList, text, setText, placeholder) => (
    <div className="card stat-card p-3 h-100">
      <h6 className="mb-3">{title}</h6>
      {list.map((skill) => (
        <div key={skill.id} className="d-flex justify-content-between align-items-center mb-2">
          <span>{skill.name} <span className="text-muted small">({skill.level})</span></span>
          <button
            type="button"
            className="btn btn-sm btn-outline-danger"
            onClick={() => setList(list.filter((s) => s.id !== skill.id))}
          >
            Remove
          </button>
        </div>
      ))}
      <div className="d-flex gap-2 mt-2">
        <input
          className="form-control form-control-sm"
          placeholder={placeholder}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          type="button"
          className="btn btn-sm btn-primary"
          onClick={() => addSkill(text, list, setList, setText)}
        >
          Add
        </button>
      </div>
    </div>
  )

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="card stat-card p-4 mb-3">
        <div className="d-flex align-items-center gap-3 mb-3">
          <img src={picturePreview} alt="profile" width="80" height="80" className="rounded-circle" />
          <div>
            <label className="form-label d-block">Profile Picture</label>
            <input type="file" accept="image/*" onChange={handlePictureChange} />
          </div>
        </div>

        <InputField label="Name" name="name" value={form.name} onChange={handleChange} error={errors.name} />

        <div className="row">
          <div className="col-md-6">
            <InputField label="Branch" name="branch" value={form.branch} onChange={handleChange} error={errors.branch} />
          </div>
          <div className="col-md-6">
            <InputField label="Semester" name="semester" type="number" value={form.semester} onChange={handleChange} error={errors.semester} />
          </div>
        </div>

        <InputField
          as="textarea"
          rows="3"
          label={`About Me (${form.aboutMe.length}/200)`}
          name="aboutMe"
          value={form.aboutMe}
          onChange={handleChange}
          error={errors.aboutMe}
        />
      </div>

      <div className="row g-3 mb-3">
        <div className="col-md-6">
          {skillBox('Skills I Can Teach', teachSkills, setTeachSkills, newTeachSkill, setNewTeachSkill, 'Add a skill you can teach')}
        </div>
        <div className="col-md-6">
          {skillBox('Skills I Want to Learn', learnSkills, setLearnSkills, newLearnSkill, setNewLearnSkill, 'Add a skill you want to learn')}
        </div>
      </div>

      <button type="submit" className="btn btn-primary" disabled={saving}>
        {saving ? 'Saving...' : 'Save Changes'}
      </button>
    </form>
  )
}
