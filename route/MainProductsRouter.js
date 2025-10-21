const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const controller = require("../controller/MainProducts.controller");

let counter = 0;
// Multer storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');  // Specify the directory where files will be stored
  },
  filename: (req, file, cb) => {
    // Add a small delay by incrementing a counter for each file
    const timestamp = Date.now() + (counter++);  // Increment counter to ensure unique filename
    setTimeout(() => {
      cb(null, timestamp + path.extname(file.originalname)); // Use timestamp + counter for uniqueness
    }, 100); // Delay of 100ms (0.1 second) to avoid name collisions
  }
});
const colors = ['Red', 'Blue', 'Green'];

// Define the fields expected in the form data and files
const fields = [
  { name: 'sizes[]', maxCount: 12 },
  { name: 'color[]', maxCount: 12 },
  { name: 'file[]', maxCount: 12 },
  { name: 'mainImage', maxCount: 1 },
  { name: 'redImages[]', maxCount: 10 },
  { name: 'greenImages[]', maxCount: 40 },
  { name: 'orangeImages[]', maxCount: 10 },
  { name: 'blackImages[]', maxCount: 10 },
  { name: 'blueImages[]', maxCount: 10 },
  { name: 'pinkImages[]', maxCount: 10 },
  { name: 'yellowImages[]', maxCount: 10 },
  { name: 'purpleImages[]', maxCount: 10 },
  { name: 'brownImages[]', maxCount: 10 },
  { name: 'grayImages[]', maxCount: 10 },
  { name: 'khakiImages[]', maxCount: 10 },
  { name: 'offwhiteImages[]', maxCount: 10 },
  { name: 'aquaImages[]', maxCount: 10 },
  { name: 'woodcolorImages[]', maxCount: 10 },
  { name: 'whiteImages[]', maxCount: 10 },
  { name: 'multicolorImages[]', maxCount: 10 },
  { name: 'beigiImages[]', maxCount: 10 },
  { name: 'uploadedImages[]', maxCount: 10 },
  { name: 'image[]', maxCount: 40 },

  
  { name: 'dImage', maxCount: 1 },
];
colors.forEach((color) => {
  fields.push({ name: `colorImages[${color}]`, maxCount: 12 });
});
const upload = multer({ storage }).fields(fields);

// Route to handle product creation with sizes, color images, gallery images, and dImage
router.post("/", upload, controller.mainproducts);  // Handles the creation of a product
router.get("/",controller.mainproduct);  // Handles the creation of a product

// // // Route to fetch products (get all or specific ones)
// router.get("/", controller.step);  // Fetches the list of products
// router.get("/view", controller.viewstep);  // Fetches the list of products
// // router.put("/:id", upload, controller.updateProduct);  // Handles the product update
// router.get("/view/:id", controller.updateStepOne);  // Handles only the status update


// // Route to update the product (includes file handling for sizes, images, etc.)
// router.put("/:id", upload, controller.updateProduct);  // Handles the product update

// // New route to only update the status of a product
// router.put("/status/:id", controller.updateProductStatus);  // Handles only the status update
// router.put("/TopProducts/:id", controller.updateProductTopProducts);  // Handles only the status update
// router.put("/factureProducts/:id", controller.updateProductFactureProducts);  // Handles only the status update
// router.put("/TopDeals/:id", controller.updateProductTopDeals);  // Handles only the status update
// router.get("/FactureProducts",controller.FactureProducts)
// router.get("/TopDeals",controller.TopDeals)
// router.get("/TopProducts",controller.TopProducts)
// router.get("/PetName/:title",controller.PetName)
// router.get("/PetSupplies/:title",controller.PetSupplies)


// router.get("/dog", controller.getProductsByCategory);  // Fetches products based on category
// router.get("/cat", controller.getProductsByCategorycat);  // Fetches products based on category
// router.get("/productdetails/:title", controller.productdetails);  
// router.get("/parent", controller.parentSupplies);  // Fetches products based on category

// router.get("/dogsubcategory", controller.dogsubcategory);  

// router.delete("/:id",controller.destroy)




// updateProductFactureProducts
module.exports = router;
