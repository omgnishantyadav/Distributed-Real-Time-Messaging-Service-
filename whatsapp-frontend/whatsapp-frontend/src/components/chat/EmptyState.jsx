import React from 'react'
import styles from './EmptyState.module.css'

const EmptyState = () => (
  <div className={styles.wrapper}>
    <div className={styles.inner}>
      <div className={styles.icon}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" width="48" height="48">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
      </div>
      <h2>ChatApp</h2>
      <p>Select a chat to start messaging</p>
      <p className={styles.hint}>or click the <strong>+</strong> button to start a new conversation</p>
    </div>

    {/* Decorative circles */}
    <div className={styles.circle1} />
    <div className={styles.circle2} />
  </div>
)

export default EmptyState
