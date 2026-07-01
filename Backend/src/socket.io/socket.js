const { redisClient } = require("../config/redis");

function socketHandler(io) {
  io.on("connection", (socket) => {
    console.log("User Connected:", socket.id);
    let currentUserId = null;

    // ✅ Register socket against userId
    socket.on("registerUser", async (userId) => {
      currentUserId = userId;
      await redisClient.sAdd(`userId:${userId}`, socket.id);
      console.log(`Registered: ${userId} -> ${socket.id}`);
    });


    // ✅ Rejoin groups on reconnect (call from frontend on connect)
    // Frontend passes: groupIds = ["g1", "g2", ...] from their DB
    socket.on("rejoin_groups", async (groupIds) => {
      for (const groupId of groupIds) {
        socket.join(groupId);
      }
      console.log(`Rejoined groups for socket ${socket.id}:`, groupIds);
    });


    // ✅ Single user message
    socket.on("singleUser", async ({ senderId, receiverId, msg }) => {
      // 1. Send to receiver's all tabs
      const receiverSockets = await redisClient.sMembers(`userId:${receiverId}`);
      receiverSockets.forEach((socketId) => {
        io.to(socketId).emit("new_message", {
          chatId: senderId,   // receiver opens senderId's chat on click
          type: "single",
          senderId,
          msg,
        });
        console.log("this is working fine");
      });


      // 2. Sync to sender's all tabs (including current)
      const senderSockets = await redisClient.sMembers(`userId:${senderId}`);
      senderSockets.forEach((socketId) => {
        io.to(socketId).emit("new_message", {
          chatId: receiverId, // sender sees it under receiverId's chat
          type: "single",
          senderId,
          msg,
        });
      });
    });


    // ✅ Create group and add members
    socket.on("create_group", async ({ groupId, members }) => {
      socket.join(groupId); // creator joins

    for (const userId of members) {
        const socketIds = await redisClient.sMembers(`userId:${userId}`);
        socketIds.forEach((socketId) => {
          const userSocket = io.sockets.sockets.get(socketId);
          if (userSocket) {
            userSocket.join(groupId);
            userSocket.emit("added_to_group", {
              chatId: groupId,
              type: "group",
              groupId,
            });
          }
        });
      }
    });


    // ✅ Group message
    // io.to(groupId) already includes sender — frontend uses senderId to
    // decide left (received) or right (sent) bubble
    socket.on("group_msg", ({ groupId, senderId, msg }) => {
      io.to(groupId).emit("new_message", {
        chatId: groupId,  // all members open groupId's chat on click
        type: "group",
        groupId,
        senderId,
        msg,
      });
    });


    // ✅ Cleanup on disconnect
    socket.on("disconnect", async () => {
      if (currentUserId) {
        await redisClient.sRem(`userId:${currentUserId}`, socket.id);
      }
      console.log("User disconnected:", socket.id);
    });
  });
}


module.exports = socketHandler;