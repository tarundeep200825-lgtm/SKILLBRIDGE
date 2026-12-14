import { useState, useEffect, useMemo, useCallback } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import PageState from '../components/PageState'
import Pagination from '../components/Pagination'
import RequestExchangeModal from '../components/RequestExchangeModal'
import SkillCard from '../components/SkillCard'
import useAsync from '../hooks/useAsync'
import useDebounce from '../hooks/useDebounce'
import { SKILL_TYPES, SKILL_LEVELS } from '../data/mockData'
import { getBrowseSkills, hasRequested } from '../services/mockApi'

const PAGE_SIZE = 6

export default function BrowseSkills() {
  const { data: skills, loading, error, reload } = useAsync(getBrowseSkills)

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [level, setLevel] = useState('All')
  const [sortBy, setSortBy] = useState('newest')
  const [page, setPage] = useState(1)
  const [selectedSkill, setSelectedSkill] = useState(null)
  const [, forceRender] = useState(0) // re-render after a request is sent

  // Search only runs 400ms after the user stops typing
  const debouncedQuery = useDebounce(query, 400)

  // Any filter change sends the user back to page 1
  useEffect(() => {
    setPage(1)
  }, [debouncedQuery, category, level, sortBy])

  // useMemo: filter + sort only run again when one of these values changes
  const results = useMemo(() => {
    const text = debouncedQuery.trim().toLowerCase()
    const filtered = (skills || []).filter(
      (s) =>
        (s.name + ' ' + s.teacher).toLowerCase().includes(text) &&
        (category === 'All' || s.category === category) &&
        (level === 'All' || s.level === level)
    )
    return filtered.sort((a, b) =>
      sortBy === 'newest' ? new Date(b.createdAt) - new Date(a.createdAt) : a.name.localeCompare(b.name)
    )
  }, [skills, debouncedQuery, category, level, sortBy])

  // useCallback: keeps the same function between renders so memo(SkillCard) can skip work
  const openRequest = useCallback((skill) => setSelectedSkill(skill), [])

  const totalPages = Math.ceil(results.length / PAGE_SIZE)
  const pageItems = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const clearFilters = () => {
    setQuery('')
    setCategory('All')
    setLevel('All')
    setSortBy('newest')
  }

  return (
    <DashboardLayout>
      <h4 className="mb-3">Browse Skills</h4>

      <div className="row g-2 mb-3">
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Search skill or teacher..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="All">All skill types</option>
            {SKILL_TYPES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="col-md-2">
          <select className="form-select" value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="All">All levels</option>
            {SKILL_LEVELS.map((l) => <option key={l}>{l}</option>)}
          </select>
        </div>
        <div className="col-md-3">
          <select className="form-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="newest">Sort: Newest first</option>
            <option value="az">Sort: A to Z</option>
          </select>
        </div>
      </div>

      <PageState loading={loading} error={error} onRetry={reload}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <span className="text-muted small">{results.length} skills found</span>
          <button className="btn btn-sm btn-link" onClick={clearFilters}>Clear filters</button>
        </div>

        <div className="row g-3">
          {pageItems.map((skill) => (
            <div className="col-md-4" key={skill.id}>
              <SkillCard skill={skill} requested={hasRequested(skill)} onRequest={openRequest} />
            </div>
          ))}
          {results.length === 0 && <p className="text-muted">No skills match your filters.</p>}
        </div>

        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </PageState>

      {selectedSkill && (
        <RequestExchangeModal
          skill={selectedSkill}
          onClose={() => setSelectedSkill(null)}
          onSent={() => {
            setSelectedSkill(null)
            forceRender((n) => n + 1)
          }}
        />
      )}
    </DashboardLayout>
  )
}
