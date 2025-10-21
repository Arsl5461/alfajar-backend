const express = require("express");
const router = express.Router();
const controller = require("../controller/Product.controller");
const multer = require("multer");
const path = require("path");

// Set up storage engine for Multer
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");  // The folder to store the uploaded files
    },
    filename: function (req, file, cb) {
        // You can customize the filename here (e.g., appending timestamp to the original filename)
        console.log(file); // This logs the file information to help you understand what Multer is processing
        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));  // Custom file name with timestamp
    }
});

// Set up Multer for file upload handling with file size limit
const upload = multer({
    storage: storage,
    limits: { fileSize: 1000000 },  // Limit the file size to 1MB
    fileFilter: (req, file, cb) => {
        // Allow only image files (you can expand this list based on your needs)
        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);  // Accept the file
        } else {
            cb(new Error('Invalid file type'), false);  // Reject the file
        }
    }
}).single('productImage');  // Expecting a single file upload with the field name 'categoryImage'

// Handle errors for file upload (global error handler)
const multerErrorHandler = (err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        // Multer specific errors
        if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ message: 'File size exceeds the allowed limit of 1MB' });
        }
        return res.status(400).json({ message: `Multer Error: ${err.message}` });
    } else if (err) {
        // General errors (including the file filter errors)
        return res.status(400).json({ message: err.message });
    }
    next();
};

// POST route for creating a new product category
router.post("/", upload, multerErrorHandler, controller.storeee);

// GET route for listing product categories
router.get("/", controller.index);
router.get("/LatestDeals", controller.LatestDeals);
router.get("/TopProducts", controller.TopProducts);
router.get("/FactureProducts", controller.FactureProducts);


// router.get("/factureProducts", controller.factureProducts);
// router.get("/latestDeals", controller.latestDeals);


// DELETE route for deleting a product category by ID
router.delete("/:id", controller.destroy);

// PUT route for updating a product category by ID (handles file upload if present)
router.put("/:id", upload, multerErrorHandler, controller.update);

module.exports = router;
