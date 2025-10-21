const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const controller = require("../controller/Addproduct.controller");

const uploadPath = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath);  // Creates the uploads folder if it doesn't exist
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadPath);  // Specifies the destination folder for the files
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9); // Unique identifier for the filename
    const ext = path.extname(file.originalname); // Extract file extension (e.g., .jpg, .png)
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);  // Combines field name, unique ID, and file extension
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);  // Allow image files
  } else {
    cb(new Error("Only image files are allowed!"), false);  // Reject non-image files
  }
};
const fields = [
  { name: "mainImage", maxCount: 1 },
  { name: "galleryImages[]", maxCount: 20 }, 
];
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },  
  fileFilter
}).fields(fields);  
router.post("/", upload, controller.addProduct); 
router.get("/", controller.index);
router.put("/:id", upload, controller.updateProduct); 
router.put("/status/:id", controller.updateProductStatus);
router.put("/TopProducts/:id", controller.updateProductTopProducts);
router.put("/factureProducts/:id", controller.updateProductFactureProducts);
router.put("/TopDeals/:id", controller.updateProductTopDeals);
router.get("/FactureProducts", controller.FactureProducts);
router.get("/TopDeals", controller.TopDeals);
router.get("/TopProducts", controller.TopProducts);
router.get("/PetName/:title", controller.PetName);
router.get("/PetSupplies/:title", controller.PetSupplies);
router.get("/dog", controller.getProductsByCategory);
router.get("/cat", controller.getProductsByCategorycat);
router.get("/productdetails/:title", controller.productdetails);
router.get("/parent", controller.parentSupplies);
router.get("/dogsubcategory", controller.dogsubcategory);
router.delete("/:id", controller.destroy);
router.get("/search", controller.search);
router.get("/relatedProducts", controller.relatedProducts);
router.get("/findbyid/:_id", controller.findProductById);

module.exports = router;
