import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { loadChatAPI, sendMessageAPI, markAsReadAPI, deleteMessageAPI } from '../../api/messageAPI'

// ── Thunks ──────────────────────────────────────────

export const loadMessages = createAsyncThunk(
  'message/load',
  async (chatId, { rejectWithValue }) => {
    try {
      const res = await loadChatAPI(chatId)
      return { chatId, messages: res.data.messages }
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message)
    }
  }
)

export const sendMessage = createAsyncThunk(
  'message/send',
  async ({ chatId, msg, type }, { rejectWithValue }) => {
    try {
      const res = await sendMessageAPI(chatId, msg, type)
      return res.data.message
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message)
    }
  }
)

export const markAsRead = createAsyncThunk(
  'message/markAsRead',
  async (chatId, { rejectWithValue }) => {
    try {
      await markAsReadAPI(chatId)
      return chatId
    } catch (err) {
      return rejectWithValue(err.message)
    }
  }
)

export const deleteMessage = createAsyncThunk(
  'message/delete',
  async (messageId, { rejectWithValue }) => {
    try {
      await deleteMessageAPI(messageId)
      return messageId
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message)
    }
  }
)

// ── Slice ────────────────────────────────────────────

const messageSlice = createSlice({
  name: 'message',
  initialState: {
    messages: [],         // messages for currently open chat
    currentChatId: null,
    loading: false,
    sending: false,
    error: null,
  },
  reducers: {
    // called by socket when new_message arrives
    socketAddMessage: (state, action) => {
      const msg = action.payload
      // only add if it belongs to current open chat
      if (state.currentChatId === msg.chatId) {
        const exists = state.messages.find(m => m._id === msg._id)
        if (!exists) state.messages.push(msg)
      }
    },
    clearMessages: (state) => {
      state.messages = []
      state.currentChatId = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadMessages.pending, (state) => {
        state.loading = true
        state.messages = []
      })
      .addCase(loadMessages.fulfilled, (state, action) => {
        state.loading = false
        state.messages = action.payload.messages
        state.currentChatId = action.payload.chatId
      })
      .addCase(loadMessages.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    builder
      .addCase(sendMessage.pending, (state) => {
        state.sending = true
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.sending = false
        state.messages.push(action.payload)
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.sending = false
        state.error = action.payload
      })

    builder
      .addCase(deleteMessage.fulfilled, (state, action) => {
        state.messages = state.messages.filter(m => m._id !== action.payload)
      })
  },
})

export const { socketAddMessage, clearMessages } = messageSlice.actions
export default messageSlice.reducer
