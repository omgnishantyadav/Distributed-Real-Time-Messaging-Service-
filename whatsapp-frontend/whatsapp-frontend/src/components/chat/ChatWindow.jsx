import React, { useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loadMessages, markAsRead } from '../../store/slices/messageSlice'
import ChatHeader from './ChatHeader'
import MessageBubble from './MessageBubble'
import MessageInput from './MessageInput'
import styles from './ChatWindow.module.css'

const ChatWindow = ({ chat }) => {
  const dispatch = useDispatch()
  const { messages, loading } = useSelector(s => s.message)
  const { user } = useSelector(s => s.auth)
  const bottomRef = useRef(null)

  useEffect(() => {
    if (chat?._id) {
      dispatch(loadMessages(chat._id))
      dispatch(markAsRead(chat._id))
    }
  }, [chat?._id, dispatch])

  // scroll to bottom whenever messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // group messages by date
  const grouped = messages.reduce((acc, msg) => {
    const date = new Date(msg.createdAt).toLocaleDateString('en-US', {
      weekday: 'long', month: 'long', day: 'numeric',
    })
    if (!acc[date]) acc[date] = []
    acc[date].push(msg)
    return acc
  }, {})

  return (
    <div className={styles.window}>
      <ChatHeader chat={chat} />

      <div className={styles.messages}>
        {loading && (
          <div className={styles.loadingWrapper}>
            <div className={styles.loadingDots}>
              <span /><span /><span />
            </div>
          </div>
        )}

        {!loading && messages.length === 0 && (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="32" height="32">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <p>No messages yet</p>
            <span>Say hello! 👋</span>
          </div>
        )}

        {!loading && Object.entries(grouped).map(([date, msgs]) => (
          <div key={date}>
            {/* Date separator */}
            <div className={styles.dateSep}>
              <span>{date}</span>
            </div>

            {msgs.map(msg => (
              <MessageBubble key={msg._id} message={msg} />
            ))}
          </div>
        ))}

        <div ref={bottomRef} />
      </div>

      <MessageInput chat={chat} />
    </div>
  )
}

export default ChatWindow
