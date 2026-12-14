import { useState } from 'react'
import axios from 'axios'
import Spinner from './Spinner'
import ErrorMessage from './ErrorMessage'

// Third-party API example: looks up a public GitHub profile.
// Shows the 3 states every API call has: loading, error, success.
export default function GithubCard() {
  const [username, setUsername] = useState('')
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const search = async (e) => {
    e.preventDefault()
    const name = username.trim()
    if (!name) return

    setLoading(true)
    setError('')
    setProfile(null)
    try {
      const res = await axios.get(`https://api.github.com/users/${name}`)
      setProfile(res.data)
    } catch (err) {
      setError(err.response && err.response.status === 404
        ? `No GitHub user named "${name}"`
        : 'Could not reach GitHub. Please try again.')
    }
    setLoading(false)
  }

  return (
    <div className="card stat-card p-3 mt-4">
      <h6 className="mb-3">GitHub Profile Viewer</h6>
      <form className="d-flex gap-2 mb-3" onSubmit={search}>
        <input className="form-control" placeholder="Enter a GitHub username, e.g. octocat"
          value={username} onChange={(e) => setUsername(e.target.value)} />
        <button className="btn btn-primary" type="submit" disabled={loading}>Search</button>
      </form>

      {loading && <Spinner text="Fetching from GitHub..." />}
      {error && <ErrorMessage message={error} onRetry={() => search({ preventDefault() {} })} />}
      {profile && (
        <div className="d-flex gap-3 align-items-center">
          <img src={profile.avatar_url} alt={profile.login} width="72" height="72" className="rounded-circle" />
          <div>
            <h6 className="mb-0">{profile.name || profile.login}</h6>
            <a href={profile.html_url} target="_blank" rel="noreferrer" className="small">@{profile.login}</a>
            <div className="small text-muted">
              {profile.public_repos} repos · {profile.followers} followers · {profile.following} following
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
