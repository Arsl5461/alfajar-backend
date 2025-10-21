const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const controller = require("../controller/testproduct.controller");

// Set up Multer storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Directory where images will be stored
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // Appends timestamp to file name
    },
});

const upload = multer({ storage });

// Route to add a product with image upload
router.post("/", upload.single('image'), controller.testProduct);