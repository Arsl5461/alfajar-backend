const Orders = require("../model/Orders.model");
const stripe = require("stripe")(process.env.STRIPE_KEY);
const SalesTax = require("sales-tax");
const Payment = require("../model/Payment.model");

exports.storeee = async (req, res) => {
  try {
    console.log(req.body);
    function generateOrderCode() {
      const randomNumber = Math.floor(100000 + Math.random() * 900000);
      return `AFC-${randomNumber}`;
    }
    req.body.orderCode = generateOrderCode()

    const order = await Orders.create(req.body);
    if (order) {
      return res.json({
        message: "Your order recived successfully!",
        status: 200,
        success: true,
        order
      });
    } else {
      return res.json({
        message: "Error creating order!",
        status: 404,
        success: false,
      });
    }
  } catch (error) {
    console.log(error.message);
    ret;
  }
};
exports.checkout = async (req, res) => {
  try {
    const { lineItems, user, cartItems, totalAmount } = req.body;

    if (!lineItems || !user || !cartItems) {
      return res.status(400).json({ error: "Missing required parameters" });
    }

    // Fetch tax rate based on provided details
    const taxRate = await SalesTax.getSalesTax(
      user.address.country,
      user.address.state,
      user.address.zip
    );
    const taxRatePercentage = Number((taxRate.rate * 100).toFixed(2)) / 100;

    // Calculate the total tax amount
    const taxAmount = Math.round(totalAmount * taxRatePercentage);

    // Add tax as a separate line item
    const taxLineItem = {
      price_data: {
        currency: "usd",
        product_data: {
          name: "Sales Tax",
        },
        unit_amount: taxAmount,
      },
      quantity: 1,
    };

    // Include tax line item in the session
    const sessionLineItems = [...lineItems, taxLineItem];

    // Create or retrieve Stripe customer
    let customer = await stripe.customers.list({ email: user.email });
    if (customer.data.length === 0) {
      customer = await stripe.customers.create({
        email: user.email,
        name: user.name,
        phone: user.phone,
        shipping: {
          name: user.name,
          address: {
            line1: user.address.line1,
            city: user.address.city,
            state: user.address.state,
            postal_code: user.address.postal_code,
            country: user.address.country,
          },
        },
      });
    }

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: sessionLineItems,
      customer: customer.id,
      mode: "payment",
      success_url: `http://localhost:3000/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: "http://localhost:3000/cancel",
    });
    // Store order details in the database
    const newOrder = new Orders({
      user: {
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
      },
      cartItems: cartItems,
      sessionId: session.id,
      totalAmount: totalAmount,
      taxAmount: taxAmount,
      status: "pending", // Order is pending until payment is confirmed
      createdAt: new Date(),
    });

    await newOrder.save();

    // Respond with the session ID
    res.json({
      sessionId: session.id,
    });
  } catch (error) {
    console.error("Error creating checkout session:", error);
    res.status(500).json({ error: error.message });
  }
};

exports.paymentSuccess = async (req, res) => {
  const { session_id } = req.query;

  if (!session_id) {
    return res.status(400).json({ error: "Session ID is missing" });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(session_id);
    const paymentData = {
      userId: session.metadata.userId,
      orderId: session.metadata.orderId,
      amount: session.amount_total / 100,
      currency: session.currency,
      paymentIntent: session.payment_intent,
      status: session.payment_status,
      paymentMethod: session.payment_method_types[0],
      createdAt: new Date(),
    };

    await Payment.create(paymentData);
    res.json({ success: true, message: "Payment recorded successfully" });
  } catch (error) {
    console.error("Error fetching session:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

exports.payment = async (req, res) => {
  const { amount } = req.body;
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: "usd",
      payment_method_types: ["card"],
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    console.error(error);
    res.status(500).send("Payment failed");
  }
};
exports.index = async (req, res) => {
  try {
    const query = {};
    const orders = await Orders.find().sort({ createdAt: -1 });
    res.json({
      status: 200,
      success: true,
      message: "Category Fetched Successfully!",
      orders,
    });
  } catch (err) {
    console.log(err);
  }
};

// Update order status
exports.updateOrderStatus = async (req, res) => {
  const { orderId } = req.params; // Get orderId from the route parameter
  const { status } = req.body; // Get the new status from the request body

  console.log("Received request to update order status:");
  console.log("Order ID:", orderId);
  console.log("New Status:", status);

  try {
    // Find the order by orderId and update its status
    const updatedOrder = await Orders.findByIdAndUpdate(
      orderId, // Find order by ID
      { status }, // Update the status field
      { new: true } // Return the updated document
    );

    if (!updatedOrder) {
      console.log("Order not found with ID:", orderId); // Log if order is not found
      return res.status(404).json({ message: "Order not found" });
    }

    // Log the updated order status
    console.log("Updated Order:", updatedOrder);

    // Send the updated order as a response
    res.status(200).json(updatedOrder);
  } catch (error) {
    console.error("Error updating order status:", error); // Log the error if there's any
    res.status(500).json({ message: "Server error" });
  }
};

exports.destroy = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);
    const orders = await Orders.findOneAndDelete({ _id: id });
    if (!orders) {
      return res.json({
        status: 404,
        success: false,
        message: "Product not found",
      });
    }
    res.json({
      status: 200,
      success: true,
      message: "Product Deleted Successfully!",
      orders,
    });
  } catch (err) {
    console.log(err);
  }
};

exports.orderUpdate = async (req, res) => {
  try {
    const { sessionId } = req.query;

    if (!sessionId) {
      return res.status(400).json({ message: "Session ID is required." });
    }

    const updatedOrder = await Orders.findOneAndUpdate(
      { sessionId },
      { status: "paid" },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ message: "Order not found." });
    }

    return res
      .status(200)
      .json({ message: "Order Updated Successfully!", updatedOrder });
  } catch (err) {
    console.error("Error updating order:", err);
    return res
      .status(500)
      .json({ message: "Internal Server Error", error: err.message });
  }
};
 // adjust path if needed

// Update order by ID
exports.updateOrder = async (req, res) => {
  const orderId = req.params.id;
  const { status, phone } = req.body;

  try {
    const order = await Orders.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    // Update fields
    if (status) order.status = status;

    if (phone) {
      // Assuming user is a subdocument with phone field
      if (order.user) {
        order.user.phone = phone;
      } else {
        order.user = { phone }; // create user subdoc if missing (optional)
      }
    }

    await order.save();

    res.json({ success: true, message: "Order updated successfully", order });
  } catch (error) {
    console.error("Error updating order:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
