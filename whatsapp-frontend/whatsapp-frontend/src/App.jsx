import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchMe } from './store/slices/authSlice'
import AuthPage from './pages/AuthPage'
import ChatPage from './pages/ChatPage'
import { connectSocket, disconnectSocket } from './socket/socket'

const App = () => {
  const dispatch = useDispatch()
  const { isAuthenticated, checked, user, loading } = useSelector(s => s.auth)

  // on mount: check if user is already logged in via cookie
  useEffect(() => {
    dispatch(fetchMe())
  }, [dispatch])

  // connect socket when authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      connectSocket(user._id)
    } else {
      disconnectSocket()
    }
  }, [isAuthenticated, user])

  // loading screen while checking auth
  if (!checked || loading) {
    return (
      <div style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-primary)',
        flexDirection: 'column',
        gap: '16px',
      }}>
        <div style={{
          width: '44px', height: '44px',
          background: 'var(--accent)',
          borderRadius: '12px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" width="22" height="22">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        </div>
        <div style={{
          width: '32px', height: '32px',
          border: '3px solid var(--border)',
          borderTopColor: 'var(--accent)',
          borderRadius: '50%',
          animation: 'spin 0.7s linear infinite',
        }} />
      </div>
    )
  }

  return isAuthenticated ? <ChatPage /> : <AuthPage />
}

export default App
