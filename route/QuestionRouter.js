const express=require("express")
const router=express.Router();
const controller=require("../controller/Question.controller")

router.post("/",controller.store)
router.post("/like",controller.like)
router.get("/",controller.show)
router.put("/:_id",controller.answer)
router.get("/allquestions",controller.allQuestions)
router.delete("/:_id",controller.destroy)
module.exports=router;





