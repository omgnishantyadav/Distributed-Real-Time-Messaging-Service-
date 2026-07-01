import React, { useState, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { sendMessage } from '../../store/slices/messageSlice'
import { getSocket } from '../../socket/socket'
import styles from './MessageInput.module.css'

const MessageInput = ({ chat }) => {
  const dispatch = useDispatch()
  const { user } = useSelector(s => s.auth)
  const { sending } = useSelector(s => s.message)

  const [text, setText] = useState('')
  const inputRef = useRef(null)

  const handleSend = async () => {
    const trimmed = text.trim()
    if (!trimmed || sending) return

    setText('')

    const socket = getSocket()
    const isGroup = chat.type === 'group'

    // 1. Save to DB via REST
    dispatch(sendMessage({ chatId: chat._id, msg: trimmed, type: chat.type }))

    // 2. Emit via socket for real-time delivery
    if (isGroup) {
      socket.emit('group_msg', {
        groupId: chat._id,
        senderId: user._id,
        msg: trimmed,
      })
    } else {
      const receiverId = chat.members?.find(m => m._id !== user._id)?._id
      if (receiverId) {
        socket.emit('singleUser', {
          senderId: user._id,
          receiverId,
          msg: trimmed,
        })
      }
    }

    inputRef.current?.focus()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className={styles.bar}>
      <textarea
        ref={inputRef}
        className={styles.input}
        placeholder="Type a message…"
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        rows={1}
      />
      <button
        className={`${styles.sendBtn} ${text.trim() ? styles.active : ''}`}
        onClick={handleSend}
        disabled={!text.trim() || sending}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
        </svg>
      </button>
    </div>
  )
}

export default MessageInput
