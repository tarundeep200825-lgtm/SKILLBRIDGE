import { Component } from 'react'

// Catches crashes in any child component and shows a friendly page
// instead of a blank white screen. (Error boundaries must be class components.)
export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container text-center py-5">
          <h1>Oops!</h1>
          <p className="text-muted">Something went wrong on this page.</p>
          <button className="btn btn-primary" onClick={() => window.location.assign('/dashboard')}>
            Back to Dashboard
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
