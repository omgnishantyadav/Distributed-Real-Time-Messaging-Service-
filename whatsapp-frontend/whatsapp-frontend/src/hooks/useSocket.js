import { useEffect, useRef } from 'react'                        // ← add useRef
import { useDispatch, useSelector } from 'react-redux'
import { getSocket, connectSocket } from '../socket/socket'
import { socketNewMessage } from '../store/slices/chatSlice'
import { socketAddMessage } from '../store/slices/messageSlice'

const useSocket = () => {
  const dispatch = useDispatch()
  const { user, isAuthenticated } = useSelector(s => s.auth)
  const { chats } = useSelector(s => s.chat)
  const activeChat = useSelector(s => s.chat.activeChat)

  // ✅ ref always holds latest activeChat value
  const activeChatRef = useRef(activeChat)
  useEffect(() => {
    activeChatRef.current = activeChat
  }, [activeChat])

  useEffect(() => {
    if (!isAuthenticated || !user) return

    const groupIds = chats.filter(c => c.type === 'group').map(c => c._id)
    const socket = connectSocket(user._id, groupIds)

    socket.on('new_message', (data) => {
      const { chatId, msg, senderId, type, groupId } = data
      const resolvedChatId = type === 'group' ? groupId || chatId : chatId

      dispatch(socketNewMessage({
        chatId: resolvedChatId,
        msg,
        senderId,
      }))

      // ✅ use ref instead of activeChat — no stale closure
      if (activeChatRef.current?._id === resolvedChatId) {
        dispatch(socketAddMessage({
          _id: `temp_${Date.now()}`,
          chatId: resolvedChatId,
          senderId: { _id: senderId },
          msg,
          type,
          readBy: [],
          createdAt: new Date().toISOString(),
        }))
      }
    })

    socket.on('added_to_group', () => {
      window.dispatchEvent(new Event('refetch_chats'))
    })

    return () => {
      socket.off('new_message')
      socket.off('added_to_group')
    }
  }, [isAuthenticated, user])    // ← removed activeChat from deps, ref handles it

}

export default useSocket