const mongoose = require("mongoose");

const ordersSchema = mongoose.Schema(
  {
    user: {
      name: { type: String },
      email: { type: String },
      phone: { type: String },
    },
    Items: [
      {
        color: {
          name: { type: String },
          image: { type: String },
        },
        title: { type: String },
        price: { type: Number },
        quantity: { type: Number },
      },
    ],
    shippingInfo: {
      province: { type: String },
      city: { type: String },
      address: { type: String },
      company: { type: String },
    },
    status: {
      type: String,
      enum: ["pending", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    orderCode: {
      type: String,
    }
  },
  {
    timestamps: true, 
  }
);

module.exports = mongoose.model("Order", ordersSchema);
