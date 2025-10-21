const express=require("express")
const router=express.Router();
const controller=require("../controller/ProductCategory.controller")
const multer=require("multer")
const path=require("path")

const storage=multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,"uploads/")
    },
    filename:function(req,file,cb){
        console.log(file)
        cb(null,file.fieldname+'-'+Date.now()+path.extname(file.originalname))
    }
})


const upload=multer({
    storage:storage,
    limits:{fileSize:1000000}
})


router.post("/",upload.single("image"),controller.storee)
router.get("/",controller.index)
router.delete("/:id",controller.destroy)

router.put("/:id", upload.single("image"), controller.update);  // Make sure controller.update exists




module.exports=router;