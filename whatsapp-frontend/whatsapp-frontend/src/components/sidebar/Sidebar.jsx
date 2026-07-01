import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUserChats, setActiveChat } from '../../store/slices/chatSlice'
import { logoutUser } from '../../store/slices/authSlice'
import ChatItem from './ChatItem'
import NewChatModal from './NewChatModal'
import CreateGroupModal from './CreateGroupModal'
import Avatar from '../common/Avatar'
import styles from './Sidebar.module.css'

const Sidebar = () => {
  const dispatch = useDispatch()
  const { chats, loading, activeChat, unreadCounts } = useSelector(s => s.chat)
  const { user } = useSelector(s => s.auth)

  const [search, setSearch] = useState('')
  const [showNewChat, setShowNewChat] = useState(false)
  const [showNewGroup, setShowNewGroup] = useState(false)
  const [showMenu, setShowMenu] = useState(false)

  useEffect(() => {
    dispatch(fetchUserChats())
    // refetch when added to new group via socket
    const handler = () => dispatch(fetchUserChats())
    window.addEventListener('refetch_chats', handler)
    return () => window.removeEventListener('refetch_chats', handler)
  }, [dispatch])

  const filtered = chats.filter(chat => {
    if (!search) return true
    const name = chat.type === 'group'
      ? chat.groupName
      : chat.members?.find(m => m._id !== user?._id)?.firstName || ''
    return name.toLowerCase().includes(search.toLowerCase())
  })

  const handleChatClick = (chat) => {
    dispatch(setActiveChat(chat))
  }

  const handleLogout = () => {
    dispatch(logoutUser())
    setShowMenu(false)
  }

  return (
    <aside className={styles.sidebar}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.userInfo}>
          <Avatar
            firstName={user?.firstName}
            lastName={user?.lastName}
            avatar={user?.avatar}
            size={38}
          />
          <span className={styles.userName}>
            {user?.firstName} {user?.lastName}
          </span>
        </div>

        <div className={styles.actions}>
          <button className={styles.iconBtn} onClick={() => setShowNewChat(true)} title="New Chat">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              <line x1="12" y1="8" x2="12" y2="14"/><line x1="9" y1="11" x2="15" y2="11"/>
            </svg>
          </button>
          <button className={styles.iconBtn} onClick={() => setShowNewGroup(true)} title="New Group">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
            </svg>
          </button>
          <div className={styles.menuWrapper}>
            <button className={styles.iconBtn} onClick={() => setShowMenu(p => !p)} title="Menu">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/>
              </svg>
            </button>
            {showMenu && (
              <div className={styles.menu}>
                <button className={styles.menuItem} onClick={handleLogout}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="15" height="15">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                    <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
                  </svg>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Search */}
      <div className={styles.searchWrapper}>
        <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="15" height="15">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          className={styles.searchInput}
          placeholder="Search chats..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Chat List */}
      <div className={styles.chatList}>
        {loading && (
          <div className={styles.loading}>
            {[1,2,3,4].map(i => <div key={i} className={styles.skeleton} />)}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className={styles.empty}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="40" height="40">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            <p>No chats yet</p>
            <span>Click + to start a conversation</span>
          </div>
        )}

        {!loading && filtered.map(chat => (
          <ChatItem
            key={chat._id}
            chat={chat}
            isActive={activeChat?._id === chat._id}
            onClick={() => handleChatClick(chat)}
            unreadCount={unreadCounts[chat._id] || 0}
          />
        ))}
      </div>

      {/* Modals */}
      {showNewChat && <NewChatModal onClose={() => setShowNewChat(false)} />}
      {showNewGroup && <CreateGroupModal onClose={() => setShowNewGroup(false)} />}
    </aside>
  )
}

export default Sidebar
