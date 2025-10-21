const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
    user: {
        name: { type: String },
        email: { type: String},
        phone: { type: String },
        address: { type: String }
    },
    cartItems: [{}],
    totalAmount: { type: Number },
    taxAmount: { type: Number },
    sessionId:{type:String},
    status: { 
        type: String, 
        enum: ['pending', 'paid', 'shipped', 'delivered', 'cancelled'], 
        default: 'pending' 
    },
    createdAt: { type: Date, default: Date.now }
});

const Order2 = mongoose.model('Order', OrderSchema);

module.exports = Order2;
