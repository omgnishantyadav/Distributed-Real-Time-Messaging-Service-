// Format timestamp to readable time
export const formatTime = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

// Format date for chat list
export const formatChatDate = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  const now = new Date()
  const diff = now - date

  const oneDay = 86400000
  const oneWeek = 7 * oneDay

  if (diff < oneDay && now.getDate() === date.getDate()) {
    return formatTime(dateStr)
  } else if (diff < oneDay * 2) {
    return 'Yesterday'
  } else if (diff < oneWeek) {
    return date.toLocaleDateString([], { weekday: 'short' })
  } else {
    return date.toLocaleDateString([], { day: '2-digit', month: '2-digit', year: '2-digit' })
  }
}

// Get initials from name
export const getInitials = (firstName = '', lastName = '') => {
  return `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase() || '?'
}

// Get display name for a chat
export const getChatName = (chat, currentUserId) => {
  if (!chat) return ''
  if (chat.type === 'group') return chat.groupName || 'Group'
  const other = chat.members?.find(m => m._id !== currentUserId)
  return other ? `${other.firstName} ${other.lastName || ''}`.trim() : 'Unknown'
}

// Get the other user in a single chat
export const getOtherUser = (chat, currentUserId) => {
  if (!chat || chat.type === 'group') return null
  return chat.members?.find(m => m._id !== currentUserId) || null
}

// Get avatar initials for a chat
export const getChatInitials = (chat, currentUserId) => {
  if (!chat) return '?'
  if (chat.type === 'group') return (chat.groupName?.[0] || 'G').toUpperCase()
  const other = getOtherUser(chat, currentUserId)
  return getInitials(other?.firstName, other?.lastName)
}

// Generate consistent color from string (for avatars)
export const stringToColor = (str = '') => {
  const colors = [
    '#00d4aa', '#4facfe', '#f093fb', '#f5576c',
    '#43e97b', '#fa709a', '#30cfd0', '#a18cd1',
  ]
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash)
  }
  return colors[Math.abs(hash) % colors.length]
}
