const mongoose = require("mongoose");

const productSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,  // Title is required
  },
  description: {
    type: String,
    required: true,  // Description is required
  },
  productImage: {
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
  topProducts: {
    type: Boolean,
    default: false,  // Default value for 'cat' is false
  },
  factureProducts: {
    type: Boolean,
    default: false,  // Default value for 'cat' is false
  },
  latestDeals: {
    type: Boolean,
    default: false,  // Default value for 'cat' is false
  },
  enabled: {
    type: Boolean,
    default: true,  // Default value is 'true' (enabled)
  },
});

module.exports = mongoose.model("Product", productSchema);
