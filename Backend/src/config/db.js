const mongoose = require('mongoose');
 
async function main(){
  try{
   await mongoose.connect(process.env.DB_CONNECTING_STRING);
     console.log("✅ MongoDB connected successfully");
    } catch(err) {
        console.log("❌ MongoDB connection failed:", err.message);
        process.exit(1); // stops server if DB connection fails
  }
}

module.exports=main;





