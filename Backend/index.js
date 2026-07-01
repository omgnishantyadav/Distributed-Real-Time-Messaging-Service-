const express = require('express');
const cookieParser = require("cookie-parser");
const authRouter = require("./src/routes/authRouter");
const main = require("./src/config/db");
const { connectRedis, redisClient } = require("./src/config/redis");
const { Server } = require("socket.io");
const http = require('http');
const cors = require("cors");
const rateLimiter=require('./src/middleware/ratelimiter');
const socketHandller = require('./src/socket.io/socket');
const chatRouter=require('./src/routes/chatRouter');
const messageRouter=require('./src/routes/messageRouter');

require('dotenv').config();

const app = express();
const server = http.createServer(app);

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true
  })
);
console.log("ratelimiter is fine?");
//Rate Limiter Code
app.use(rateLimiter);
console.log("ratelimiter is fine");
app.use('/user', authRouter);
app.use('/chat',chatRouter);
app.use('/message',messageRouter);

// app.use('/chat')


const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true
  }
});

socketHandller(io);

Promise.all([main(), connectRedis()])
  .then(() =>{
    server.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.log("Connection failed:", err.message);
  });