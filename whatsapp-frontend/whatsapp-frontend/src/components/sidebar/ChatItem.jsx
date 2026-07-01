import React from 'react'
import { useSelector } from 'react-redux'
import Avatar from '../common/Avatar'
import { getChatName, getChatInitials, getOtherUser, formatChatDate, stringToColor } from '../../utils/helpers'
import styles from './ChatItem.module.css'

const ChatItem = ({ chat, isActive, onClick, unreadCount }) => {
  const { user } = useSelector(s => s.auth)

  const name = getChatName(chat, user?._id)
  const otherUser = getOtherUser(chat, user?._id)
  const isGroup = chat.type === 'group'
  const lastMsg = chat.lastMessage
  const color = stringToColor(name)

  const lastMsgText = lastMsg?.msg || 'Tap to start chatting'
  const lastMsgTime = lastMsg?.createdAt ? formatChatDate(lastMsg.createdAt) : ''

  return (
    <div
      className={`${styles.item} ${isActive ? styles.active : ''}`}
      onClick={onClick}
    >
      {/* Avatar */}
      {isGroup ? (
        <div className={styles.groupAvatar} style={{ background: color }}>
          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
          </svg>
        </div>
      ) : (
        <Avatar
          firstName={otherUser?.firstName}
          lastName={otherUser?.lastName}
          avatar={otherUser?.avatar}
          size={46}
          online={otherUser?.isOnline}
        />
      )}

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.top}>
          <span className={styles.name}>{name}</span>
          {lastMsgTime && <span className={styles.time}>{lastMsgTime}</span>}
        </div>
        <div className={styles.bottom}>
          <span className={`${styles.preview} ${!lastMsg?.msg ? styles.empty : ''}`}>
            {lastMsgText}
          </span>
          {unreadCount > 0 && (
            <span className={styles.badge}>
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default ChatItem
