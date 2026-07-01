const express=require('express');
const auth=require('../middleware/auth');

const chatRouter=express.Router();

const {
  createSingleChat,
  createGroupChat,
  getUserChats,
  getChatById,
  addMember,
  removeMember,
  leaveGroup,
} = require('../controler/chat');

chatRouter.get('/',auth,getUserChats);
chatRouter.get('/:chatId',auth,getChatById);
chatRouter.post('/single',auth,createSingleChat);
chatRouter.post('/group',auth,createGroupChat);
chatRouter.put('/group/:id/add',auth,addMember);
chatRouter.put('/group/:id/leave',auth,leaveGroup);
chatRouter.put('/group/:id/remove',auth,removeMember);

module.exports=chatRouter;