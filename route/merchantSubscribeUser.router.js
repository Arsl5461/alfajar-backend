const express=require("express")
const router=express.Router();
const controller=require("../controller/merchantSubscribeUser.controller")

router.post("/",controller.subscribe)
router.get("/",controller.index)
router.delete("/:_id",controller.destroy)
module.exports=router;