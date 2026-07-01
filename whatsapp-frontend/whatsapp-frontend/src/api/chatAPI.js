import api from './axiosInstance'

// GET /chat  — all chats for sidebar
export const getUserChatsAPI = () =>
  api.get('/chat')

// GET /chat/:chatId
export const getChatByIdAPI = (chatId) =>
  api.get(`/chat/${chatId}`)

// POST /chat/single  — start a single chat
export const createSingleChatAPI = (receiverId) =>
  api.post('/chat/single', { receiverId })

// POST /chat/group  — create group
export const createGroupChatAPI = (groupName, members) =>
  api.post('/chat/group', { groupName, members })

// PUT /chat/group/:id/add
export const addMemberAPI = (chatId, userId) =>
  api.put(`/chat/group/${chatId}/add`, { userId })

// PUT /chat/group/:id/remove
export const removeMemberAPI = (chatId, userId) =>
  api.put(`/chat/group/${chatId}/remove`, { userId })

// PUT /chat/group/:id/leave
export const leaveGroupAPI = (chatId) =>
  api.put(`/chat/group/${chatId}/leave`)
