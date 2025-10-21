const express=require("express")
const router=express.Router();
const controller=require("../controller/Subscribeuser.controller")

router.post("/",controller.subscribe)
module.exports=router;