import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteMessage } from '../../store/slices/messageSlice'
import { formatTime } from '../../utils/helpers'
import styles from './MessageBubble.module.css'

const MessageBubble = ({ message }) => {
  const dispatch = useDispatch()
  const { user } = useSelector(s => s.auth)
  const [showMenu, setShowMenu] = useState(false)

  const senderId = message.senderId?._id || message.senderId
  const isMine = senderId === user?._id
  const senderName = message.senderId?.firstName || ''
  const time = formatTime(message.createdAt)
  const isRead = message.readBy?.length > 0

  const handleDelete = () => {
    dispatch(deleteMessage(message._id))
    setShowMenu(false)
  }

  return (
    <div className={`${styles.wrapper} ${isMine ? styles.mine : styles.theirs}`}>
      {/* Sender name for group chats */}
      {!isMine && senderName && (
        <span className={styles.senderName}>{senderName}</span>
      )}

      <div
        className={`${styles.bubble} ${isMine ? styles.sentBubble : styles.receivedBubble}`}
        onMouseEnter={() => isMine && setShowMenu(true)}
        onMouseLeave={() => setShowMenu(false)}
      >
        <p className={styles.text}>{message.msg}</p>

        <div className={styles.meta}>
          <span className={styles.time}>{time}</span>
          {isMine && (
            <span className={`${styles.tick} ${isRead ? styles.read : ''}`}>
              {isRead ? (
                // double blue tick
                <svg viewBox="0 0 18 11" width="16" height="10" fill="currentColor">
                  <path d="M17.394.566a.5.5 0 0 0-.707 0L7.343 9.91 4.807 7.374a.5.5 0 0 0-.707.707l2.89 2.89a.5.5 0 0 0 .707 0L17.394 1.273a.5.5 0 0 0 0-.707z"/>
                  <path d="M13.394.566a.5.5 0 0 0-.707 0L5 8.253l-.707-.707a.5.5 0 0 0-.707.707l1.06 1.06a.5.5 0 0 0 .708 0l8.04-8.04a.5.5 0 0 0 0-.707z"/>
                </svg>
              ) : (
                // single grey tick
                <svg viewBox="0 0 12 11" width="14" height="10" fill="currentColor">
                  <path d="M11.1.566a.5.5 0 0 0-.707 0L4 7.06 1.5 4.56a.5.5 0 0 0-.707.707l2.853 2.854a.5.5 0 0 0 .707 0L11.1 1.273a.5.5 0 0 0 0-.707z"/>
                </svg>
              )}
            </span>
          )}
        </div>

        {/* Delete option on hover */}
        {isMine && showMenu && (
          <button className={styles.deleteBtn} onClick={handleDelete}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14H6L5 6"/>
              <path d="M10 11v6M14 11v6"/>
              <path d="M9 6V4h6v2"/>
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}

export default MessageBubble
