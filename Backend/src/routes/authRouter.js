const express=require('express');
const authRouter=express.Router();
const auth=require('../middleware/auth');

const {login,Register,logout,FindMe,SearchByMobile}  = require("../controler/userAuth");


authRouter.post('/register',Register);
authRouter.post('/login',login);
authRouter.post('/logout',logout);

authRouter.get('/me',auth,FindMe);
authRouter.get('/search/:phone_no',auth,SearchByMobile);

module.exports = authRouter;


