const mongoose = require("mongoose");

const petproductcategorySchema = mongoose.Schema({
  title: {
    type: String,
    required: true,  // Title is required
  },
  description: {
    type: String,
    required: true,  // Description is required
  },
  petProductImage: {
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
  dog: {
    type: Boolean,
    default: false,  // Default value for 'cat' is false
  },
  smallpets: {
    type: Boolean,
    default: false,  // Default value for 'cat' is false
  },
  fish: {
    type: Boolean,
    default: false,  // Default value for 'cat' is false
  },
  topdog: {
    type: Boolean,
    default: false,  // Default value for 'cat' is false
  },
  topcat: {
    type: Boolean,
    default: false,  // Default value for 'cat' is false
  },
  enabled: {
    type: Boolean,
    default: true,  // Default value is 'true' (enabled)
  },
});

module.exports = mongoose.model("PetProductCategory", petproductcategorySchema);