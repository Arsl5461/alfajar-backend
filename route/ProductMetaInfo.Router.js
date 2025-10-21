const express = require("express");
const router = express.Router();
const controller = require("../controller/ProductMetaInfo.controller")


router.post("/",controller.store)
router.get("/",controller.index)
router.get("/getbycode",controller.getByProductCode)
router.get("/:_id",controller.get)
router.delete("/:_id",controller.destroy)
router.put("/:_id",controller.update)


module.exports=router;