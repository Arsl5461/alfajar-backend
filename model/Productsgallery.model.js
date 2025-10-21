const mongoose = require("mongoose");

const ProductsgallerySchema = mongoose.Schema(
  {
    title: {
      type: String,
      // required: true, // Make title required
      // Remove index: true if you are using schema.index() elsewhere
    },

    productcode: {
      type: String,
      required: true, // Make productcode required
    },

    allImages: [
      {
        size: { 
          type: String, 
          required: true 
        }, // Size of the product, e.g. 'Small', 'Medium'
        
        color: { 
          type: String, 
          required: true 
        }, // Color of the product, e.g. 'Red', 'Blue'
        
        uploadedImages: { 
          type: String, 
          required: true 
        }, // Path to the uploaded image file

        isAvailable: { 
          type: Boolean, 
          default: false 
        }, // Availability status, default to false
      },
    ],

    uniquesizesArray: {
      type: [String],  // Array of unique sizes
      default: [], // Default to an empty array
    },

    uniquecolorsArray: {
      type: [String],  // Array of unique colors
      default: [], // Default to an empty array
    },

    createdAt: {
      type: Date,
      default: Date.now, // Automatically set the creation date
    },

  },
  { timestamps: true } // Add `createdAt` and `updatedAt` automatically
);

// If you need an index on title, do it here
ProductsgallerySchema.index({ title: 1 });

module.exports = mongoose.model("Productsgallery", ProductsgallerySchema);
