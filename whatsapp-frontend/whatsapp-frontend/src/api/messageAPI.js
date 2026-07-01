import api from './axiosInstance'

// GET /message/:chatId  — load all messages
export const loadChatAPI = (chatId) =>
  api.get(`/message/${chatId}`)

// POST /message/:chatId  — send message
export const sendMessageAPI = (chatId, msg, type) =>
  api.post(`/message/${chatId}`, { msg, type })

// PUT /message/:chatId/read  — mark as read
export const markAsReadAPI = (chatId) =>
  api.put(`/message/${chatId}/read`)

// DELETE /message/:messageId
export const deleteMessageAPI = (messageId) =>
  api.delete(`/message/${messageId}`)
