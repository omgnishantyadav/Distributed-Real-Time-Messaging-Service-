import { io } from 'socket.io-client'

let socket = null

export const getSocket = () => {
  if (!socket) {
    socket = io('http://localhost:4000', {
      withCredentials: true,
      autoConnect: false,
    })
  }
  return socket
}

export const connectSocket = (userId, groupIds = []) => {
  const s = getSocket()
  if (!s.connected) {
    s.connect()
  }

  s.on('connect', () => {
    console.log('Socket connected:', s.id)
    s.emit('registerUser', userId)
    if (groupIds.length > 0) {
      s.emit('rejoin_groups', groupIds)
    }
  })

  return s
}

export const disconnectSocket = () => {
  if (socket && socket.connected) {
    socket.disconnect()
    socket = null
  }
}
