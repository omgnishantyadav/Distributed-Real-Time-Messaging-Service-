const redis = require("redis");
const redisClient = redis.createClient({
  url: "redis://localhost:6379"
});

redisClient.on("connect", () => {
  console.log("Redis connected");
});

redisClient.on("error", (err) => {
  console.log("Redis Error:", err);
});

async function connectRedis() {
  await redisClient.connect();
}

module.exports = { redisClient, connectRedis };