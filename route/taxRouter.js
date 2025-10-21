const express=require("express")
const router=express.Router();
const controller=require("../controller/tax.controller")


router.post("/",controller.store)


module.exports=router;