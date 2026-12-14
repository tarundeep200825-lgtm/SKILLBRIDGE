import { createContext, useContext, useState } from 'react'

// Global state: who is logged in. Any component can call useAuth()
// instead of passing the user down through props.
const AuthContext = createContext(null)

// Turns "aditi.sharma@college.edu" into "Aditi Sharma"
export function emailToName(email) {
  return email
    .split('@')[0]
    .split(/[.\-_]/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ')
}

function readSavedUser() {
  const name = localStorage.getItem('loggedInName')
  const email = localStorage.getItem('loggedInEmail')
  return name ? { name, email } : null
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSavedUser)

  const login = (email) => {
    const loggedIn = { name: emailToName(email), email }
    localStorage.setItem('loggedInName', loggedIn.name)
    localStorage.setItem('loggedInEmail', loggedIn.email)
    setUser(loggedIn)
  }

  const logout = () => {
    localStorage.removeItem('loggedInName')
    localStorage.removeItem('loggedInEmail')
    setUser(null)
  }

  const updateName = (name) => {
    localStorage.setItem('loggedInName', name)
    setUser((prev) => ({ ...prev, name }))
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, updateName }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
