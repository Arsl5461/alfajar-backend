const mongoose = require("mongoose");

const PaymentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", // Assuming you have a User model
    },
    orderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Order", // Assuming you have an Order model
    },
    amount: {
        type: Number,
    },
    currency: {
        type: String,
    },
    paymentIntent: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ["paid", "pending", "failed"],
    },
    paymentMethod: {
        type: String,
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Payment", PaymentSchema);
