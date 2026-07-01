// controllers/message.js
const Message = require('../modules/Message');  // ← models not modules
const Chat = require('../modules/Chat');        // ← models not modules

// ── Load all messages of a chat ───────────────────────
const LoadChat = async (req, res) => {
  try {
    const { chatId } = req.params;

    const messages = await Message.find({ chatId })
      .populate('senderId', 'firstName lastName avatar')
      .sort({ createdAt: 1 });

    res.status(200).json({ success: true, messages });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── Send a message ────────────────────────────────────
const SendMessage = async (req, res) => {
  try {
    const { chatId } = req.params;
    const { msg, type } = req.body;
    const senderId = req.user._id;

    const chat = await Chat.findById(chatId);
    if (!chat) {
      return res.status(404).json({ message: 'Chat not found' });
    }

    const newMessage = await Message.create({
      chatId,
      senderId,
      msg,
      type
    });

    await Chat.findByIdAndUpdate(chatId, { lastMessage: newMessage._id });

    res.status(201).json({ success: true, message: newMessage });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── Mark all messages in chat as read ─────────────────
const MarkAsRead = async (req, res) => {
  try {
    const { chatId } = req.params;
    const userId = req.user._id;

    await Message.updateMany(
      { chatId, readBy: { $nin: [userId] } },
      { $push: { readBy: userId } }
    );

    res.status(200).json({ success: true, message: 'Messages marked as read' });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── Delete a message ──────────────────────────────────
const DeleteMessage = async (req, res) => {
  try {
    const { messageId } = req.params;
    const userId = req.user._id;

    const message = await Message.findById(messageId);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    if (message.senderId.toString() !== userId.toString()) {
      return res.status(403).json({ message: 'Cannot delete others message' });
    }

    await message.deleteOne();

    res.status(200).json({ success: true, message: 'Message deleted' });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { LoadChat, SendMessage, MarkAsRead, DeleteMessage };