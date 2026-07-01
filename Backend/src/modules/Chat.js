// models/Chat.js
const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['single', 'group'],
    required: true
  },

  members: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true     // both users for single, all members for group
  }],
  //-- 
  lastMessage: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Message',   // for sidebar preview (last msg text + time)
  },
  // ── group only fields ──
  groupName: {
    type: String,
    default: null      // null for single chats
  },

  groupAvatar: {
    type: String,
    default: null
  },

  admin: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null      // null for single chats
  },

}, { timestamps: true });

const Chat = mongoose.model('Chat', chatSchema);
module.exports = Chat;