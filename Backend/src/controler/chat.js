// controllers/chat.controller.js
const Chat = require('../modules/Chat');

// ── GET all chats of logged in user ──────────────────
const getUserChats = async (req, res) => {
  try {
    const chats = await Chat.find({ members: req.user._id })
      .populate('members', 'firstName lastName avatar isOnline lastSeen')
      .populate('lastMessage')
      .sort({ updatedAt: -1 }); // most recent chat on top

    res.status(200).json({ success: true, chats });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── GET single chat by id ─────────────────────────────
const getChatById = async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.chatId)
      .populate('members', 'firstName lastName avatar isOnline lastSeen')
      .populate('lastMessage');

    if (!chat) return res.status(404).json({ message: 'Chat not found' });

    res.status(200).json({ success: true, chat });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── POST create single chat ───────────────────────────
const createSingleChat = async (req, res) => {
  try {
    const { receiverId } = req.body;
    const senderId = req.user._id;

    // check if chat already exists between these two
    const existingChat = await Chat.findOne({
      type: 'single',
      members: { $all: [senderId, receiverId] }
    });

    
    if (existingChat) {
      return res.status(200).json({ success: true, chat: existingChat });
    }

    // create new chat
    const chat = await Chat.create({
      type: 'single',
      members: [senderId, receiverId]
    });

    const populatedChat = await chat.populate(
      'members',
      'firstName lastName avatar isOnline'
    );

    res.status(201).json({ success: true, chat: populatedChat });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── POST create group chat ────────────────────────────
const createGroupChat = async (req, res) => {
  try {
    const { groupName, members } = req.body;
    // always add creator to members
    const allMembers = [...new Set([...members, req.user._id.toString()])];

    const chat = await Chat.create({
      type: 'group',
      groupName,
      members: allMembers,
      admin: req.user._id
    });

    const populatedChat = await chat.populate(
      'members',
      'firstName lastName avatar'
    );

    res.status(201).json({ success: true, chat: populatedChat });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── PUT add member to group ───────────────────────────
const addMember = async (req, res) => {
  try {
    const { userId } = req.body;
    const chat = await Chat.findById(req.params.id);

    if (!chat) return res.status(404).json({ message: 'Chat not found' });
    if (chat.admin.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only admin can add members' });
    }

    if (chat.members.includes(userId)) {
      return res.status(400).json({ message: 'User already in group' });
    }

    chat.members.push(userId);
    await chat.save();

    res.status(200).json({ success: true, chat });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── PUT remove member from group ─────────────────────
const removeMember = async (req, res) => {
  try {
    const { userId } = req.body;
    const chat = await Chat.findById(req.params.id);  // ✅ was req.params.chatId

    if (!chat) return res.status(404).json({ message: 'Chat not found' });
    if (chat.admin.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only admin can remove members' });
    }

    chat.members = chat.members.filter(m => m.toString() !== userId);
    await chat.save();

    res.status(200).json({ success: true, chat });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── PUT leave group ───────────────────────────────────
const leaveGroup = async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.id);  // ✅ was req.params.chatId
    const userId = req.user._id.toString();

    if (!chat) return res.status(404).json({ message: 'Chat not found' });

    if (chat.admin.toString() === userId) {
      const nextAdmin = chat.members.find(m => m.toString() !== userId);
      chat.admin = nextAdmin || null;
    }

    chat.members = chat.members.filter(m => m.toString() !== userId);
    await chat.save();

    res.status(200).json({ success: true, message: 'Left group' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getUserChats,
  getChatById,
  createSingleChat,
  createGroupChat,
  addMember,
  removeMember,
  leaveGroup
};