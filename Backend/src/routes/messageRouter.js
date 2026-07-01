const express = require('express');
const messageRouter = express.Router();
const Auth = require('../middleware/auth');
const { LoadChat, SendMessage, MarkAsRead, DeleteMessage } = require('../controler/message');

// load all messages of a chat
messageRouter.get('/:chatId',Auth, LoadChat);

// send a message
messageRouter.post('/:chatId',Auth, SendMessage);

// mark messages as read (blue tick)
messageRouter.put('/:chatId/read',Auth, MarkAsRead);

// delete a single message
messageRouter.delete('/:messageId',Auth, DeleteMessage);

module.exports = messageRouter;