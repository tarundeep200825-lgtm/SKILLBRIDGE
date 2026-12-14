import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import InputField from '../components/InputField'
import Pagination from '../components/Pagination'
import ConfirmModal from '../components/ConfirmModal'
import ErrorMessage from '../components/ErrorMessage'
import Tabs from '../components/Tabs'

describe('InputField', () => {
  it('shows the label and the error message', () => {
    render(<InputField label="Email" name="email" value="" onChange={() => {}} error="Email is required" />)
    expect(screen.getByLabelText('Email')).toHaveClass('is-invalid')
    expect(screen.getByText('Email is required')).toBeInTheDocument()
  })

  it('calls onChange when the user types', async () => {
    const onChange = vi.fn()
    render(<InputField label="Name" name="name" value="" onChange={onChange} />)
    await userEvent.type(screen.getByLabelText('Name'), 'A')
    expect(onChange).toHaveBeenCalled()
  })
})

describe('Pagination', () => {
  it('renders nothing for a single page', () => {
    const { container } = render(<Pagination page={1} totalPages={1} onChange={() => {}} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('goes to the clicked page', async () => {
    const onChange = vi.fn()
    render(<Pagination page={1} totalPages={3} onChange={onChange} />)
    await userEvent.click(screen.getByRole('button', { name: '3' }))
    expect(onChange).toHaveBeenCalledWith(3)
  })

  it('disables Prev on the first page', () => {
    render(<Pagination page={1} totalPages={3} onChange={() => {}} />)
    expect(screen.getByRole('button', { name: 'Prev' }).closest('li')).toHaveClass('disabled')
  })
})

describe('ConfirmModal', () => {
  it('calls confirm and cancel handlers', async () => {
    const onConfirm = vi.fn()
    const onCancel = vi.fn()
    render(<ConfirmModal message="Delete React?" onConfirm={onConfirm} onCancel={onCancel} />)

    expect(screen.getByText('Delete React?')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }))
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(onConfirm).toHaveBeenCalledTimes(1)
    expect(onCancel).toHaveBeenCalledTimes(1)
  })
})

describe('ErrorMessage', () => {
  it('shows a Retry button that works', async () => {
    const onRetry = vi.fn()
    render(<ErrorMessage message="Server down" onRetry={onRetry} />)
    await userEvent.click(screen.getByRole('button', { name: 'Retry' }))
    expect(onRetry).toHaveBeenCalled()
  })
})

describe('Tabs', () => {
  it('marks the active tab and switches tabs', async () => {
    const onChange = vi.fn()
    render(<Tabs tabs={[{ key: 'a', label: 'One' }, { key: 'b', label: 'Two' }]} active="a" onChange={onChange} />)
    expect(screen.getByText('One')).toHaveClass('active')
    await userEvent.click(screen.getByText('Two'))
    expect(onChange).toHaveBeenCalledWith('b')
  })
})
