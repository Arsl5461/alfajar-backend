const express = require("express")
const router = express.Router()
const controller = require("../controller/Coupon.controller")

router.post("/",controller.store)
router.post("/apply-coupon",controller.apply)
router.post("/disable",controller.disAble)
router.get("/",controller.index)
router.delete("/:_id",controller.destroy)
router.put("/:_id",controller.update)

module.exports = router