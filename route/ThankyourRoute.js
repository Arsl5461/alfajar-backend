const express=require("express")
const router=express.Router();
const controller=require("../controller/Thankyou.controller")

router.post("/",controller.thankyou)
module.exports=router;