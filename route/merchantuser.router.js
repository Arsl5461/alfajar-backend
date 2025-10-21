const express=require("express")
const router=express.Router();
const controller=require("../controller/merchantUser.controller")

router.post("/",controller.user)
router.post("/login",controller.login)
router.get("/:id",controller.get)
router.get("/",controller.index)
router.post("/verifyotp",controller.verifyOTP)
router.post("/forgot-password",controller.findEmailAndSendOtp)
router.post("/verifypassword",controller.verifyPassword)
router.post("/changepassword",controller.changePassword)
router.post("/userByGoogle",controller.userFromGoogle)
router.put("/:_id",controller.update)
router.delete("/:_id",controller.destroy)
// router.post("/forgot-password",controller.findEmailAndSendOtp);
// router.post("/signInOTP",controller.signInOTP)

module.exports=router;





