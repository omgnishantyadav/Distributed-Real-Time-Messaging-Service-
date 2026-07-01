import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser } from '../../store/slices/authSlice'
import { clearError } from '../../store/slices/authSlice'
import styles from './Auth.module.css'

const Login = ({ onSwitch }) => {
  const dispatch = useDispatch()
  const { loading, error } = useSelector(s => s.auth)

  const [form, setForm] = useState({ emailId: '', password: '' })

  useEffect(() => {
    dispatch(clearError())
  }, [])

  const handleChange = (e) =>
    setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(loginUser(form))
  }

  return (
    <div className={styles.card}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </div>
        <span className={styles.logoText}>ChatApp</span>
      </div>

      <h1 className={styles.title}>Welcome back</h1>
      <p className={styles.subtitle}>Sign in to continue your conversations</p>

      {error && <div className={styles.error}>{error}</div>}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.field}>
          <label className={styles.label}>Email</label>
          <input
            className={styles.input}
            type="email"
            name="emailId"
            placeholder="you@example.com"
            value={form.emailId}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Password</label>
          <input
            className={styles.input}
            type="password"
            name="password"
            placeholder="••••••••"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        <button className={styles.btn} type="submit" disabled={loading}>
          {loading ? <span className={styles.spinner} /> : 'Sign In'}
        </button>
      </form>

      <p className={styles.switchText}>
        Don't have an account?{' '}
        <button className={styles.switchBtn} onClick={onSwitch}>
          Register
        </button>
      </p>
    </div>
  )
}

export default Login
