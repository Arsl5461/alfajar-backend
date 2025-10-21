const mongoose = require("mongoose");

const productdetailsSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,  // Title is required
  },
  // description: {
  //   type: String,
  //   required: true,  // Description is required (if you want to keep it)
  // },
  GImage: {
    type: String,  // File path or URL for the image
  },
  size: {
    type: String,  // File path or URL for the image
    default:""

  },
  color: {
    type: String,  // Changed to a string to hold only one size value
    enum: ['red', 'grey', 'blue', 'black', 'yellow', 'orange'], // Valid size options
    required: true,  // Size is mandatory
  },
  price: {
    type:Number,
    default:0
},
// description: {
//   type:String,
// },
// warnings: {
//   type:String,
// },
// dIRECTIONS: {
//   type:String,
// },


});

module.exports = mongoose.model("ProductDetails", productdetailsSchema);
