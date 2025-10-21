const mongoose = require("mongoose");

const MainProductsSchema = mongoose.Schema({
    title: {
    type: String,
  },
  description: {
    type: String,
  },
  instructions: {
    type: String,
  },
  productcode: {
    type: String,
  },
  description: {
    type: String,

  },
  Dog: {
    type: Boolean,
    default: false, // Default to false
  },
  Cat: {
    type: Boolean,
    default: false, // Default to false
  },
  Fish: {
    type: Boolean,
    default: false, // Default to false
  },
  Bird: {
    type: Boolean,
    default: false, // Default to false
  },
  SmallPets: {
    type: Boolean,
    default: false, // Default to false
  },
  warnings: {
    type: String,

  },
  sku: {
    type: String,

  },
  categoryType: {
    type: String,
    default: null,  // Default value set to null

  },
  subcategory: {
    type: String,
    default: null,  // Default value set to null

  },
//   Dog: {
//     type: Boolean,
//     default: false, // Default to false
//   },
//   Cat: {
//     type: Boolean,
//     default: false, // Default to false
//   },
//   Fish: {
//     type: Boolean,
//     default: false, // Default to false
//   },
//   Bird: {
//     type: Boolean,
//     default: false, // Default to false
//   },
//   SmallPets: {
//     type: Boolean,
//     default: false, // Default to false
//   },
//   categoryType: {
//     type: String,
//     default: null,  // Default value set to null

//   },
//   subcategory: {
//     type: String,
//     default: null,  // Default value set to null

//   },
//   catsubcategory: {
//     type: String,
//     default: null,  // Default value set to null
//   },
//   dogsubcategory: {
//     type: String,
//     default: null,  // Default value set to null
//   },
//   birdsubcategory: {
//     type: String,
//     default: null,  // Default value set to null
//   },
//   smallpetssubcategory: {
//     type: String,
//     default: null,  // Default value set to null
//   },
allSizes: [
    {
      size: { type: String, }, // Color name (e.g., 'Red')
    //   color: { type: String, required: true }, // Color name (e.g., 'Red')

    //   uploadedImages: { type: String, required: true }, // Color image (file path)
    //   isAvailable: { type: Boolean, default: false }, // Availability (default to false)
      length: { type: String,  }, // Color name (e.g., 'Red')
      width: { type: String,  }, // Color name (e.g., 'Red')
      height: { type: String, }, // Color name (e.g., 'Red')
      price: { type: String,  }, // Color name (e.g., 'Red')
      neckgirth: { type: String, }, // Color name (e.g., 'Red')
      chestgirth: { type: String, }, // Color name (e.g., 'Red')
      dimension: { type: String,  }, // Color name (e.g., 'Red')
      lifestage: { type: String,  }, // Color name (e.g., 'Red')
      weight: { type: String,  }, // Color name (e.g., 'Red')






    },
  ],
  

  allImages: [
    {
      size: { type: String, required: true }, // Color name (e.g., 'Red')
      color: { type: String, required: true }, // Color name (e.g., 'Red')

      uploadedImages: { type: String, required: true }, // Color image (file path)
      isAvailable: { type: Boolean, default: false }, // Availability (default to false)
    },
  ],

  uniquesizesArray: {
    type: [String],  // Array of strings to store the paths for gallery images
    default: [], // Default to an empty array if no gallery images are provided
  },
  uniquecolorsArray: {
    type: [String],  // Array of strings to store the paths for gallery images
    default: [], // Default to an empty array if no gallery images are provided
  },
  metaInfo: {
    title: { type: String },
    description: { type: String },
    keywords: { type: [String] },
  },
});

module.exports = mongoose.model("MainProducts", MainProductsSchema);
