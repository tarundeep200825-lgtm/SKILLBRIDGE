import Spinner from './Spinner'
import ErrorMessage from './ErrorMessage'

// Wrap a page's content in this. It shows the spinner while loading,
// the error box if the request failed, otherwise the real content.
export default function PageState({ loading, error, onRetry, children }) {
  if (loading) return <Spinner />
  if (error) return <ErrorMessage message={error} onRetry={onRetry} />
  return children
}
