const mongoose = require("mongoose");

const subcategorySchema = mongoose.Schema({
  title: {
    type: String,
    required: true,  // Title is required
  },
  categoryType: {
    type: String,
    required: true,  // Description is required
  },
  petName: {
    type: String,
    required: true,  // Description is required
  },
  description: {
    type: String,
    required: true,  // Description is required
  },
  categoryTitle: {
    type: String,
    required: true,  // Description is required
  },
  // categoryId: {
  //   type: mongoose.Schema.Types.ObjectId,  // Category field should be an ObjectId
  //   ref: "ProductCategory",  // Reference to ProductCategory model
  //   required: true,  // Ensure categoryId is required
  // },
  // categoryId: {
  //   type: mongoose.Schema.Types.ObjectId,
  //   ref: 'Category', // Assuming you're linking it to the Category model
  //   required: true
  // },
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'ProductCategory' },

  subcategoryImage: {
    type: String,
  },
  enabled: {
    type: Boolean,
    default: true,  // Default value is 'true' (enabled)
  },
  cat: {
    type: Boolean,
    default: false,  // Default value for 'cat' is false
  },
  bird: {
    type: Boolean,
    default: false,  // Default value for 'cat' is false
  },
  dog: {
    type: Boolean,
    default: false,  // Default value for 'dog' is false
  },
  smallpets: {
    type: Boolean,
    default: false,  // Default value for 'smallpets' is false
  },
  fish: {
    type: Boolean,
    default: false,  // Default value for 'fish' is false
  },
  topdog: {
    type: Boolean,
    default: false,  // Default value for 'topdog' is false
  },
  topcat: {
    type: Boolean,
    default: false,  // Default value for 'topcat' is false
  },
});

module.exports = mongoose.model("SubCategory", subcategorySchema);
