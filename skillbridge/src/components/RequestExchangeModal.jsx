import { useState } from 'react'
import Modal from './Modal'
import InputField from './InputField'
import Spinner from './Spinner'
import ErrorMessage from './ErrorMessage'
import useAsync from '../hooks/useAsync'
import { useToast } from '../context/ToastContext'
import { useNotificationStore } from '../store/notificationStore'
import { getMySkills, requestExchange } from '../services/mockApi'
import { validateExchangeRequest } from '../utils/validators'

// Popup opened from Browse Skills. Sends a real request to the (mock) backend.
export default function RequestExchangeModal({ skill, onClose, onSent }) {
  const { showToast } = useToast()
  const refreshUnread = useNotificationStore((state) => state.refreshUnread)
  const mySkills = useAsync(getMySkills)

  const [form, setForm] = useState({ offer: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleSend = async () => {
    const found = validateExchangeRequest(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSending(true)
    try {
      await requestExchange({ skill, offer: form.offer, message: form.message })
      refreshUnread()
      showToast(`Request sent to ${skill.teacher}`)
      onSent()
    } catch (err) {
      showToast(err.message, 'danger')
      setSending(false)
    }
  }

  return (
    <Modal
      title={`Request ${skill.name}`}
      onClose={onClose}
      footer={
        <>
          <button className="btn btn-outline-secondary" onClick={onClose} disabled={sending}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSend} disabled={sending || mySkills.loading}>
            {sending ? 'Sending...' : 'Send Request'}
          </button>
        </>
      }
    >
      <p className="text-muted small">
        You want to learn <strong>{skill.name}</strong> ({skill.level}) from{' '}
        <strong>{skill.teacher}</strong>.
      </p>

      {mySkills.loading && <Spinner text="Loading your skills..." />}
      {mySkills.error && <ErrorMessage message={mySkills.error} onRetry={mySkills.reload} />}

      {mySkills.data && (
        <>
          <InputField
            as="select"
            label="Skill you will teach in return"
            name="offer"
            value={form.offer}
            onChange={handleChange}
            error={errors.offer}
          >
            <option value="">Select a skill</option>
            {mySkills.data.map((s) => (
              <option key={s.id} value={s.name}>{s.name}</option>
            ))}
          </InputField>

          <InputField
            as="textarea"
            rows="3"
            label="Message"
            name="message"
            value={form.message}
            onChange={handleChange}
            error={errors.message}
            placeholder="Tell them what you want to learn..."
          />
        </>
      )}
    </Modal>
  )
}
