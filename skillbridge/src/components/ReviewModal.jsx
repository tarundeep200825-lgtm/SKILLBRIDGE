import { useState } from 'react'
import Modal from './Modal'
import InputField from './InputField'
import { validateReview } from '../utils/validators'

// Popup to rate a completed exchange
export default function ReviewModal({ exchange, saving, onSubmit, onClose }) {
  const [form, setForm] = useState({ rating: 5, text: '' })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleSubmit = () => {
    const found = validateReview(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    onSubmit(Number(form.rating), form.text.trim())
  }

  return (
    <Modal
      title={`Review ${exchange.with}`}
      onClose={onClose}
      footer={
        <>
          <button className="btn btn-outline-secondary" onClick={onClose} disabled={saving}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={saving}>
            {saving ? 'Submitting...' : 'Submit Review'}
          </button>
        </>
      }
    >
      <p className="text-muted small">Exchange: {exchange.skill}</p>
      <InputField as="select" label="Rating" name="rating" value={form.rating} onChange={handleChange}>
        {[5, 4, 3, 2, 1].map((n) => (
          <option key={n} value={n}>{n} star{n > 1 ? 's' : ''}</option>
        ))}
      </InputField>
      <InputField
        as="textarea"
        rows="3"
        label="Your review"
        name="text"
        value={form.text}
        onChange={handleChange}
        error={errors.text}
        placeholder="How did the session go?"
      />
    </Modal>
  )
}
