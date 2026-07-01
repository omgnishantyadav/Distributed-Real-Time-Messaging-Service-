import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { searchByPhoneAPI } from '../../api/authAPI'
import { createSingleChat } from '../../store/slices/chatSlice'
import Avatar from '../common/Avatar'
import styles from './NewChatModal.module.css'

const NewChatModal = ({ onClose }) => {
  const dispatch = useDispatch()
  const [phone, setPhone] = useState('')
  const [result, setResult] = useState(null)
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!phone.trim()) return
    setSearching(true)
    setError('')
    setResult(null)
    try {
      const res = await searchByPhoneAPI(phone.trim())
      setResult(res.data)
    } catch {
      setError('User not found')
    } finally {
      setSearching(false)
    }
  }

  const handleStartChat = async () => {
    if (!result?._id) return
    await dispatch(createSingleChat(result._id))
    onClose()
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <h3>New Chat</h3>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSearch} className={styles.searchForm}>
          <input
            className={styles.input}
            placeholder="Search by phone number..."
            value={phone}
            onChange={e => setPhone(e.target.value)}
            autoFocus
          />
          <button className={styles.searchBtn} type="submit" disabled={searching}>
            {searching ? <span className={styles.spinner} /> : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            )}
          </button>
        </form>

        {error && <p className={styles.error}>{error}</p>}

        {result && (
          <div className={styles.result}>
            <Avatar firstName={result.firstName} lastName={result.lastName} avatar={result.avatar} size={46} />
            <div className={styles.info}>
              <span className={styles.name}>{result.firstName} {result.lastName}</span>
              <span className={styles.phone}>{result.phone_no}</span>
            </div>
            <button className={styles.startBtn} onClick={handleStartChat}>
              Chat
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default NewChatModal
