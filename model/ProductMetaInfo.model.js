const mongoose = require("mongoose");

const productMetaSchema = mongoose.Schema(
  {
    productCode: {
      type: String,
      required: true,
      unique: true,
    },
    title: {
      type: String,
    },
    description: {
      type: String,
    },
    keywords: {
      type: [String],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("ProductMeta", productMetaSchema);
