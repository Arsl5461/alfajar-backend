const mongoose = require("mongoose");

const AddProductSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  productcode: {
    type: String,
  },
  description: {
    type: String,
  },
  sku: {
    type: String,unique:true
  },
  price: {
    type: Number,
  },
  fabric: {
    type: String,
  },
  color: {
    type: String,
  },
  weight: {
    type: String,
  },
  quantity: {
    type: Number,
  },
  mainImage: {
    type: String,
    required: true,
  },
  galleryImages: {
    type: [String], 
    default: [],
  },
}, {
  timestamps: true, 
});

module.exports = mongoose.model("Addproduct", AddProductSchema);
