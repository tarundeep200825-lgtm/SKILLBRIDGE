import { useState, useEffect, useMemo, useCallback } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import PageState from '../components/PageState'
import Pagination from '../components/Pagination'
import StudentCard from '../components/StudentCard'
import useAsync from '../hooks/useAsync'
import useDebounce from '../hooks/useDebounce'
import { useToast } from '../context/ToastContext'
import { getStudents, sendFriendRequest } from '../services/mockApi'

const PAGE_SIZE = 6

export default function Discover() {
  const { data: students, loading, error, reload, refresh } = useAsync(getStudents)
  const { showToast } = useToast()

  const [query, setQuery] = useState('')
  const [branch, setBranch] = useState('All')
  const [sortBy, setSortBy] = useState('rating')
  const [page, setPage] = useState(1)
  const [busyId, setBusyId] = useState(null)

  const debouncedQuery = useDebounce(query, 400)

  useEffect(() => {
    setPage(1)
  }, [debouncedQuery, branch, sortBy])

  const branches = useMemo(() => [...new Set((students || []).map((s) => s.branch))], [students])

  const results = useMemo(() => {
    const text = debouncedQuery.trim().toLowerCase()
    return (students || [])
      .filter(
        (s) =>
          (s.name + ' ' + s.teaches.join(' ') + ' ' + s.branch).toLowerCase().includes(text) &&
          (branch === 'All' || s.branch === branch)
      )
      .sort((a, b) => (sortBy === 'rating' ? b.rating - a.rating : a.name.localeCompare(b.name)))
  }, [students, debouncedQuery, branch, sortBy])

  const totalPages = Math.ceil(results.length / PAGE_SIZE)
  const pageItems = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleAddFriend = useCallback(async (student) => {
    setBusyId(student.id)
    try {
      await sendFriendRequest(student)
      await refresh()
      showToast(`Friend request sent to ${student.name}`)
    } catch (err) {
      showToast(err.message, 'danger')
    }
    setBusyId(null)
  }, [refresh, showToast])

  return (
    <DashboardLayout>
      <h4 className="mb-3">Discover Students</h4>

      <div className="row g-2 mb-4">
        <div className="col-md-5">
          <input
            className="form-control"
            placeholder="Search by name, branch or skill..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select className="form-select" value={branch} onChange={(e) => setBranch(e.target.value)}>
            <option value="All">All branches</option>
            {branches.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div className="col-md-3">
          <select className="form-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="rating">Sort: Top rated</option>
            <option value="name">Sort: A to Z</option>
          </select>
        </div>
      </div>

      <PageState loading={loading} error={error} onRetry={reload}>
        <div className="row g-3">
          {pageItems.map((student) => (
            <div className="col-md-4" key={student.id}>
              <StudentCard student={student} busy={busyId === student.id} onAddFriend={handleAddFriend} />
            </div>
          ))}
          {results.length === 0 && <p className="text-muted">No students match your search.</p>}
        </div>

        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </PageState>
    </DashboardLayout>
  )
}
