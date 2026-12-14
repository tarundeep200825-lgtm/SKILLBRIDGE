import { describe, it, expect, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import useDebounce from '../hooks/useDebounce'

describe('useDebounce', () => {
  it('only updates after the delay', () => {
    vi.useFakeTimers()
    const { result, rerender } = renderHook(({ value }) => useDebounce(value, 400), {
      initialProps: { value: 'a' }
    })

    rerender({ value: 'ab' })
    expect(result.current).toBe('a') // still the old value

    act(() => vi.advanceTimersByTime(400))
    expect(result.current).toBe('ab') // now updated

    vi.useRealTimers()
  })
})
