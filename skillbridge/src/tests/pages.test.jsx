import { describe, it, expect, beforeEach } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import renderWithProviders from './renderWithProviders'
import Login from '../pages/Login'
import BrowseSkills from '../pages/BrowseSkills'
import { setSimulateError } from '../services/mockApi'

beforeEach(() => {
  localStorage.clear()
  setSimulateError(false)
})

describe('Login page', () => {
  it('shows validation errors for an empty form', async () => {
    renderWithProviders(<Login />)
    await userEvent.click(screen.getByRole('button', { name: 'Login' }))
    expect(await screen.findByText('Email is required')).toBeInTheDocument()
    expect(screen.getByText('Password is required')).toBeInTheDocument()
  })

  it('logs in with valid details and shows a toast', async () => {
    renderWithProviders(<Login />)
    await userEvent.type(screen.getByLabelText('College Email'), 'aditi.sharma@college.edu')
    await userEvent.type(screen.getByLabelText('Password'), 'abc123')
    await userEvent.click(screen.getByRole('button', { name: 'Login' }))

    expect(await screen.findByText(/Logged in successfully/)).toBeInTheDocument()
    expect(localStorage.getItem('loggedInName')).toBe('Aditi Sharma')
  })
})

// BrowseSkills needs a logged-in user (Navbar shows the name)
function loginFirst() {
  localStorage.setItem('loggedInName', 'Aditi Sharma')
  localStorage.setItem('loggedInEmail', 'aditi.sharma@college.edu')
}

describe('Browse Skills page', () => {
  it('shows a loading spinner first, then the skills, with pagination', async () => {
    loginFirst()
    renderWithProviders(<BrowseSkills />)
    expect(screen.getByText('Loading...')).toBeInTheDocument()
    expect(await screen.findByText(/skills found/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '2' })).toBeInTheDocument() // more than 6 skills => page 2
  })

  it('filters with the debounced search box', async () => {
    loginFirst()
    renderWithProviders(<BrowseSkills />)
    await screen.findByText(/skills found/)

    await userEvent.type(screen.getByPlaceholderText(/Search skill/), 'Figma')
    await waitFor(() => expect(screen.getByText('1 skills found')).toBeInTheDocument(), { timeout: 2000 })
    expect(screen.getByText('Figma')).toBeInTheDocument()
  })

  it('shows an error with Retry when the server fails', async () => {
    loginFirst()
    setSimulateError(true)
    renderWithProviders(<BrowseSkills />)
    expect(await screen.findByText(/Could not reach the server/)).toBeInTheDocument()

    setSimulateError(false)
    await userEvent.click(screen.getByRole('button', { name: 'Retry' }))
    expect(await screen.findByText(/skills found/)).toBeInTheDocument()
  })

  it('Request Exchange: validates, sends and disables the button', async () => {
    loginFirst()
    renderWithProviders(<BrowseSkills />)
    await screen.findByText(/skills found/)

    await userEvent.type(screen.getByPlaceholderText(/Search skill/), 'Guitar')
    await screen.findByText('1 skills found', {}, { timeout: 2000 })
    await userEvent.click(screen.getByRole('button', { name: 'Request Exchange' }))

    // modal is open: sending an empty form shows errors
    const send = await screen.findByRole('button', { name: 'Send Request' })
    await waitFor(() => expect(send).not.toBeDisabled())
    await userEvent.click(send)
    expect(await screen.findByText(/Choose a skill you will teach/)).toBeInTheDocument()

    await userEvent.selectOptions(screen.getByLabelText(/Skill you will teach/), 'React.js')
    await userEvent.type(screen.getByLabelText('Message'), 'I want to learn guitar basics')
    await userEvent.click(send)

    expect(await screen.findByText(/Request sent to Arjun Rao/)).toBeInTheDocument()
    expect(await screen.findByRole('button', { name: 'Request Sent' })).toBeDisabled()
  })
})
