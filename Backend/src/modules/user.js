// models/User.js
const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 20
  },
  lastName: {
    type: String,
    minlength: 3,
    maxlength: 20
  },
  emailId: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    immutable: true
  },
  password: {
    type: String,
    required: true
  },
  phone_no: {
    type: String,
    required: true,
    unique: true,
    index: true
  },

  // ── add these ──
  avatar: {
    type: String,
    default: null        // profile picture URL
  },
  about: {
    type: String,
    default: "Hey there! I am using WhatsApp",
    maxlength: 139
  },

  isOnline: {
    type: Boolean,
    default: false       // for online/offline indicator
  },
  
  lastSeen: {
    type: Date,
    default: null        // "last seen today at 10:30 AM"
  }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
module.exports = User;