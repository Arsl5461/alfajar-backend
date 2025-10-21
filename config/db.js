const mongoose =require("mongoose")
require('dotenv').config();
const connectDb=async(req,res)=>{
    await mongoose.connect(`${process.env.MONGO_DB}`)
    console.log("Mongodb connected")
}

module.exports=connectDb; 