const express = require("express");
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const controller = require("../controller/Gallery.controller");

// Set up multer storage with custom filename generation
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Define the folder where files should be stored
    const uploadPath = 'uploads/';  // You can change this to any folder you want
    // Create the folder if it doesn't exist
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);  // Set the destination folder
  },
  filename: (req, file, cb) => {
    // Generate a unique filename using timestamp and random number
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const fileExtension = path.extname(file.originalname);  // Get the file extension
    const uniqueFilename = uniqueSuffix + fileExtension;  // Combine the unique suffix with the file extension
    cb(null, uniqueFilename);  // Use the unique filename
  }
});

// Set up multer with the custom storage configuration
const upload = multer({ storage: storage });

// Route to handle file uploads (accepting multiple images)
router.post('/single', upload.single('image'), controller.store);  
router.post('/', upload.array('images', 10), controller.store);  // Accept up to 10 images

module.exports = router;
