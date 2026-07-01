const User = require("../modules/user");  // ← fixed typo
const jwt = require("jsonwebtoken");
const { redisClient } = require("../config/redis");

const Auth = async (req, res, next) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      throw new Error("Token is not present");
    }

    const payload = jwt.verify(token, process.env.JWT_KEY);
    const { _id } = payload;

    if (!_id) {
      throw new Error("Invalid token");
    }

    const isBlocked = await redisClient.exists(`token:${token}`);
    if (isBlocked) {
      throw new Error("Invalid Token");
    }

    const user = await User.findById(_id);
    if (!user) {
      throw new Error("User doesn't exist");
    }

    req.user = user;  // ← fixed, was req.result
    next();

  } catch (err) {
    res.status(401).send("Error: " + err.message);
  }
};

module.exports = Auth;