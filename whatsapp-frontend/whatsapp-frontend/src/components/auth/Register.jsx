import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { registerUser, clearError } from '../../store/slices/authSlice'
import styles from './Auth.module.css'

const Register = ({ onSwitch }) => {
  const dispatch = useDispatch()
  const { loading, error } = useSelector(s => s.auth)
  const [success, setSuccess] = useState(false)

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    emailId: '',
    password: '',
    phone_no: '',
  })

  useEffect(() => {
    dispatch(clearError())
  }, [])

  const handleChange = (e) =>
    setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await dispatch(registerUser(form))
    if (res.meta.requestStatus === 'fulfilled') {
      setSuccess(true)
      setTimeout(() => onSwitch(), 1500)
    }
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

      <h1 className={styles.title}>Create account</h1>
      <p className={styles.subtitle}>Join and start messaging</p>

      {error && <div className={styles.error}>{typeof error === 'string' ? error : 'Registration failed'}</div>}
      {success && <div className={styles.success}>Registered! Redirecting to login…</div>}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.row}>
          <div className={styles.field}>
            <label className={styles.label}>First Name</label>
            <input className={styles.input} name="firstName" placeholder="John"
              value={form.firstName} onChange={handleChange} required />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Last Name</label>
            <input className={styles.input} name="lastName" placeholder="Doe"
              value={form.lastName} onChange={handleChange} />
          </div>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Email</label>
          <input className={styles.input} type="email" name="emailId"
            placeholder="you@example.com" value={form.emailId} onChange={handleChange} required />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Phone Number</label>
          <input className={styles.input} name="phone_no" placeholder="+91 9999999999"
            value={form.phone_no} onChange={handleChange} required />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Password</label>
          <input className={styles.input} type="password" name="password"
            placeholder="••••••••" value={form.password} onChange={handleChange} required />
        </div>

        <button className={styles.btn} type="submit" disabled={loading}>
          {loading ? <span className={styles.spinner} /> : 'Create Account'}
        </button>
      </form>

      <p className={styles.switchText}>
        Already have an account?{' '}
        <button className={styles.switchBtn} onClick={onSwitch}>Sign In</button>
      </p>
    </div>
  )
}

export default Register
