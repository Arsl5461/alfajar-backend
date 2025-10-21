const controller = require("../controller/merchantOrder.controller")
const express=require("express")

const router=express.Router();
router.post("/",controller.store);
router.get("/:_id",controller.get);

module.exports= router