import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUserChats } from '../store/slices/chatSlice'
import Sidebar from '../components/sidebar/Sidebar'
import ChatWindow from '../components/chat/ChatWindow'
import EmptyState from '../components/chat/EmptyState'
import useSocket from '../hooks/useSocket'
import styles from './ChatPage.module.css'

const ChatPage = () => {
  const dispatch = useDispatch()
  const { activeChat } = useSelector(s => s.chat)

  // initialize socket listeners
  useSocket()

  useEffect(() => {
    dispatch(fetchUserChats())
  }, [dispatch])

  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.main}>
        {activeChat ? <ChatWindow chat={activeChat} /> : <EmptyState />}
      </main>
    </div>
  )
}

export default ChatPage
