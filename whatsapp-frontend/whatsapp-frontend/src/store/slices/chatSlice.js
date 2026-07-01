import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import {
  getUserChatsAPI,
  createSingleChatAPI,
  createGroupChatAPI,
  addMemberAPI,
  removeMemberAPI,
  leaveGroupAPI,
} from '../../api/chatAPI'

// ── Thunks ──────────────────────────────────────────

export const fetchUserChats = createAsyncThunk(
  'chat/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const res = await getUserChatsAPI()
      return res.data.chats
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message)
    }
  }
)

export const createSingleChat = createAsyncThunk(
  'chat/createSingle',
  async (receiverId, { rejectWithValue }) => {
    try {
      const res = await createSingleChatAPI(receiverId)
      return res.data.chat
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message)
    }
  }
)

export const createGroupChat = createAsyncThunk(
  'chat/createGroup',
  async ({ groupName, members }, { rejectWithValue }) => {
    try {
      const res = await createGroupChatAPI(groupName, members)
      return res.data.chat
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message)
    }
  }
)

export const leaveGroup = createAsyncThunk(
  'chat/leaveGroup',
  async (chatId, { rejectWithValue }) => {
    try {
      await leaveGroupAPI(chatId)
      return chatId
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message)
    }
  }
)

// ── Slice ────────────────────────────────────────────

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    chats: [],
    activeChat: null,       // currently open chat object
    loading: false,
    error: null,
    unreadCounts: {},       // { chatId: number }
  },
  reducers: {
    setActiveChat: (state, action) => {
      state.activeChat = action.payload
      // clear unread when opening chat
      if (action.payload?._id) {
        state.unreadCounts[action.payload._id] = 0
      }
    },
    clearActiveChat: (state) => {
      state.activeChat = null
    },
    // called by socket new_message — updates sidebar
    socketNewMessage: (state, action) => {
      const { chatId, msg, senderId } = action.payload
      const idx = state.chats.findIndex(c => c._id === chatId)

      if (idx !== -1) {
        const chat = state.chats[idx]
        // update last message preview
        chat.lastMessage = { msg, senderId, createdAt: new Date().toISOString() }
        // increment unread only if this chat is NOT active
        if (state.activeChat?._id !== chatId) {
          state.unreadCounts[chatId] = (state.unreadCounts[chatId] || 0) + 1
        }
        // move to top of list
        state.chats.splice(idx, 1)
        state.chats.unshift(chat)
      }
    },
    // called when someone adds us to a group via socket
    addNewChat: (state, action) => {
      const exists = state.chats.find(c => c._id === action.payload._id)
      if (!exists) {
        state.chats.unshift(action.payload)
      }
    },
    clearUnread: (state, action) => {
      state.unreadCounts[action.payload] = 0
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserChats.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchUserChats.fulfilled, (state, action) => {
        state.loading = false
        state.chats = action.payload
      })
      .addCase(fetchUserChats.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    builder
      .addCase(createSingleChat.fulfilled, (state, action) => {
        const exists = state.chats.find(c => c._id === action.payload._id)
        if (!exists) state.chats.unshift(action.payload)
        state.activeChat = action.payload
      })

    builder
      .addCase(createGroupChat.fulfilled, (state, action) => {
        state.chats.unshift(action.payload)
        state.activeChat = action.payload
      })

    builder
      .addCase(leaveGroup.fulfilled, (state, action) => {
        state.chats = state.chats.filter(c => c._id !== action.payload)
        if (state.activeChat?._id === action.payload) {
          state.activeChat = null
        }
      })
  },
})

export const {
  setActiveChat,
  clearActiveChat,
  socketNewMessage,
  addNewChat,
  clearUnread,
} = chatSlice.actions

export default chatSlice.reducer
