const mongoose = require("mongoose");

const ProductCategorySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
    },
    description: {
      type: String,
      default: "",
    },
    image: {
      type: String,
    },
  },
  {
    timestamps: true, // ✅ Correct place
  }
);

ProductCategorySchema.index({ title: 1 }, { unique: true });
const ProductCategory = mongoose.model("ProductCategory", ProductCategorySchema);

module.exports = ProductCategory;
