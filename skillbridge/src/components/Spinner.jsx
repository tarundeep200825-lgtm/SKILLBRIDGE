// Loading indicator shown while data is being fetched
export default function Spinner({ text = 'Loading...' }) {
  return (
    <div className="text-center py-5 text-muted">
      <div className="spinner-border text-primary mb-2" role="status"></div>
      <div>{text}</div>
    </div>
  )
}
