import { useState, useEffect } from 'react'

// Returns `value` only after the user stops changing it for `delay` ms.
// Used so search boxes don't re-filter on every single keystroke.
export default function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
