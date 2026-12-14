import { useState, useEffect, useRef, useCallback } from 'react'

// Runs an async function when the page opens and tracks 3 things:
//   loading -> true while waiting
//   error   -> message if it failed
//   data    -> the result
// reload()  shows the spinner again (used by the Retry button)
// refresh() fetches again quietly, without a spinner (after add/delete etc.)
export default function useAsync(fetcher) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const fetcherRef = useRef(fetcher)
  fetcherRef.current = fetcher

  const load = useCallback((showSpinner) => {
    if (showSpinner) setLoading(true)
    setError('')
    return fetcherRef
      .current()
      .then((result) => setData(result))
      .catch((err) => setError(err.message || 'Something went wrong'))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    load(true)
  }, [load])

  // useCallback keeps these functions the same between renders
  const reload = useCallback(() => load(true), [load])
  const refresh = useCallback(() => load(false), [load])

  return { data, loading, error, setData, reload, refresh }
}
