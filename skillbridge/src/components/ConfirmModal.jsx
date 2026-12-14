import Modal from './Modal'

// "Are you sure?" popup. Replaces window.confirm().
export default function ConfirmModal({
  title = 'Are you sure?',
  message,
  confirmText = 'Delete',
  variant = 'danger',
  loading = false,
  onConfirm,
  onCancel
}) {
  return (
    <Modal
      title={title}
      onClose={onCancel}
      footer={
        <>
          <button className="btn btn-outline-secondary" onClick={onCancel} disabled={loading}>
            Cancel
          </button>
          <button className={`btn btn-${variant}`} onClick={onConfirm} disabled={loading}>
            {loading ? 'Please wait...' : confirmText}
          </button>
        </>
      }
    >
      <p className="mb-0">{message}</p>
    </Modal>
  )
}
