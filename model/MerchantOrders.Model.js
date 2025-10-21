const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  user: {
    name: { type: String },
    email: { type: String },
    phone: { type: String },
  },
  cartItems: [{}],
  totalAmount: { type: Number },
//   taxAmount: { type: Number },
  orderNumber: { type: String },
//   subtotal: { type: Number },
//   shipping: { type: Number },
  status: {
    type: String,
    enum: ["pending", "paid", "shipped", "delivered", "cancelled"],
    default: "pending",
  },
  createdAt: { type: String },
//   couponData: {
//     type: Object,
//     default: null,
//   },
});

const Order2 = mongoose.model("merchantOrder", OrderSchema);

module.exports = Order2;
