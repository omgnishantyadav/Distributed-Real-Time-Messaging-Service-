const User = require("../modules/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const validate = require("../utils/validator");
const { redisClient } = require('../config/redis');
const Register = async (req, res) => {
  try {
    // validate request body
    console.log("here we are(1)");
    validate(req.body);
    console.log("here we are(1)");
    const { emailId, password } = req.body;

    // hash password
    req.body.password = await bcrypt.hash(password, 10);

    // create user in DB
    const user = await User.create(req.body);

    // generate JWT token
    const token = jwt.sign(
      {
        _id: user._id,
        emailId: user.emailId
      },
      process.env.JWT_KEY,
      { expiresIn: 60 * 60 }
    );

    // store token in cookie
    res.cookie("token", token, {
      maxAge: 60 * 60 * 1000
    });

    // send response
    res.status(201).send("Register Successful");

  } catch (err) {
    res.status(400).send("Error: " + err.message);
  }
};

const login = async (req, res) => {
  try{
    const { emailId, password } = req.body;

    if(!emailId)
            throw new Error("Invalid Credentials");
    if(!password)
            throw new Error("Invalid Credentials");
    
    const user= await User.findOne({emailId});
    if(!user) throw new Error("Invalid Credintial");
    
    const isMatch=await bcrypt.compare(password,user.password);

    if(!isMatch) throw new Error("Invalid Credintial");
    
    const token=jwt.sign({
      _id:user._id,
      emailId: user.emailId
    },
     process.env.JWT_KEY,
     { expiresIn: 60 * 60 }
    );
    res.cookie("token",token,{
      maxAge:60 * 60 * 1000
    });
    res.status(201).send("login Successful");
    }
  catch(err){
    res.status(400).send("Error :" + err.message);
    } 
};

const logout = async(req,res)=>{
    try{

        const {token} = req.cookies;
        const payload = jwt.decode(token);

        await redisClient.set(`token:${token}`,'Blocked');
        await redisClient.expireAt(`token:${token}`,payload.exp);
    //    Token add kar dung Redis ke blockList
    //    Cookies ko clear kar dena.....

    res.cookie("token",null,{expires: new Date(Date.now())});
    res.send("Logged Out Succesfully");

    }
    catch(err){
       res.status(503).send("Error: "+err);
    }
}

const FindMe = async (req, res) => {
  try {
    const { token } = req.cookies;
    const payload = jwt.verify(token, process.env.JWT_KEY);
    if (!payload) throw new Error("token invalid");

    const id = payload._id;  // ✅ fix: was payload.id

    // ✅ use "user:${id}" instead of "userId:${id}"
    // "userId:${id}" is reserved for socket SET in socket.js
    const cached = await redisClient.get(`user:${id}`);
    if (cached) {
      return res.status(200).json(JSON.parse(cached));
    }

    const myinfo = await User.findById(id).select("-password");
    if (!myinfo) throw new Error("token invalid");

    await redisClient.setEx(`user:${id}`, 3600, JSON.stringify(myinfo));
    res.status(200).json(myinfo);

  } catch (err) {
    res.status(500).send("Error: " + err.message);
  }
};

const SearchByMobile= async (req,res)=>{
try{
  const {phone_no}= req.params;
  const {token}=req.cookies;
   //JWT verify
  const payload=jwt.verify(token,process.env.JWT_KEY);
  if(!payload) throw new Error("Invalid token");
  
  const user= await User.findOne({phone_no}).select("-password");// retrun except password
  if(!user) throw new Error("User Not Found");
  
  res.status(200).send(user);
}
catch(err){
    res.status(500).send("Error"+err);
}
}

module.exports = { login,Register,logout,FindMe,SearchByMobile};