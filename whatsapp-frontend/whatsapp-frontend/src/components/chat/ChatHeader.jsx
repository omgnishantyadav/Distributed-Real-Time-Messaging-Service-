import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { clearActiveChat, leaveGroup } from '../../store/slices/chatSlice'
import { clearMessages } from '../../store/slices/messageSlice'
import { getChatName, getOtherUser, stringToColor } from '../../utils/helpers'
import Avatar from '../common/Avatar'
import styles from './ChatHeader.module.css'

const ChatHeader = ({ chat }) => {
  const dispatch = useDispatch()
  const { user } = useSelector(s => s.auth)
  const [showMenu, setShowMenu] = useState(false)

  const isGroup = chat.type === 'group'
  const name = getChatName(chat, user?._id)
  const otherUser = getOtherUser(chat, user?._id)

  const memberCount = chat.members?.length || 0
  const subtitle = isGroup
    ? `${memberCount} members`
    : otherUser?.isOnline ? 'Online' : 'Offline'

  const handleBack = () => {
    dispatch(clearActiveChat())
    dispatch(clearMessages())
  }

  const handleLeaveGroup = async () => {
    await dispatch(leaveGroup(chat._id))
    setShowMenu(false)
  }

  return (
    <div className={styles.header}>
      <div className={styles.left}>
        <button className={styles.backBtn} onClick={handleBack}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="18" height="18">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>

        {isGroup ? (
          <div className={styles.groupAv} style={{ background: stringToColor(name) }}>
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
            </svg>
          </div>
        ) : (
          <Avatar
            firstName={otherUser?.firstName}
            lastName={otherUser?.lastName}
            avatar={otherUser?.avatar}
            size={38}
            online={otherUser?.isOnline}
          />
        )}

        <div className={styles.info}>
          <span className={styles.name}>{name}</span>
          <span className={`${styles.sub} ${otherUser?.isOnline ? styles.online : ''}`}>
            {subtitle}
          </span>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.menuWrapper}>
          <button className={styles.iconBtn} onClick={() => setShowMenu(p => !p)}>
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/>
            </svg>
          </button>

          {showMenu && (
            <div className={styles.menu}>
              {isGroup && (
                <button className={styles.menuItem} onClick={handleLeaveGroup}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                    <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
                  </svg>
                  Leave Group
                </button>
              )}
              <button className={styles.menuItem} onClick={handleBack}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
                Close Chat
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ChatHeader
