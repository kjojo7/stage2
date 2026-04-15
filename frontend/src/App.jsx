import { useState, useEffect } from 'react'
import './App.css'
import Login from './components/Login'
import ServicesCRUD from './components/ServicesCRUD'
import { getSession, saveSession, clearSession } from './api/auth'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Check if user session exists on mount
  useEffect(() => {
    const session = getSession()
    if (session) {
      setUser(session)
    }
    setLoading(false)
  }, [])

  const handleLoginSuccess = (userData) => {
    setUser(userData)
    saveSession(userData)
  }

  const handleLogout = () => {
    setUser(null)
    clearSession()
  }

  if (loading) {
    return <div className="app-container"><p>Loading...</p></div>
  }

  if (!user) {
    return <Login onLoginSuccess={handleLoginSuccess} />
  }

  return (
    <div className="app-container">
      <div className="app-header">
        <h2>Welcome, {user.username}</h2>
        <button className="btn btn-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
      <ServicesCRUD />
    </div>
  )
}

export default App
