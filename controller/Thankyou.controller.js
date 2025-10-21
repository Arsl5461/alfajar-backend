const { response } = require("express");
const sendEmail = require("../utils/thankyouEmailService");

exports.thankyou = async (req, res) => {
  try {
    const order = req.body;
    console.log("🚀 ~ exports.thankyou= ~ order:", order);
    const email = order.user.email;
    const subject = "Order Received Successfully!";
    const text = `Thank you for your order with Pawdailies!`;
    console.log(email);
    let productDetailsHtml = "";
    order.cartItems.forEach((item) => {
      console.log(item.price_data.product_data.images[0]);
      const imageUrl = `${process.env.IMAGE_URL}/${item.price_data.product_data.images[0]}`;

      console.log("🚀 ~ order.cartItems.forEach ~ imageUrl:", imageUrl);
      productDetailsHtml += `
        <tr>
          <td style="padding: 10px; border: 1px solid #ddd;">
            <img src="${imageUrl}" alt="${
        item.price_data.product_data.name
      }" width="50" height="50">
            ${item.price_data.product_data.name}
          </td>
          <td style="padding: 10px; text-align: left; border: 1px solid #ddd;">$${(
            item.price_data.unit_amount / 100
          ).toFixed(2)}</td>
          <td style="padding: 10px; text-align: left; border: 1px solid #ddd;">${
            item.quantity
          }</td>
          <td style="padding: 10px; text-align: left; border: 1px solid #ddd;">$${(
            (item.price_data.unit_amount / 100) *
            item.quantity
          ).toFixed(2)}</td>
        </tr>
      `;
    });

    const totalAmount = order.totalAmount;
    const taxAmount = (order.taxAmount / 100).toFixed(2);
    const html = `
      <html>
        <body style="font-family: Arial, sans-serif; background-color: #f3f4f7; margin: 0; padding: 0;">
          <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 20px;">
            <div style="background-color: #031A6B; color: #ffffff; padding: 15px; text-align: center; border-radius: 8px;">
              <h1>Thank You for Your Order!</h1>
            </div>
            <div style="padding: 20px;">
              <h2 style="color: #031A6B;">Order Submitted Successfully!</h2>
              <p>We appreciate your purchase and are excited to deliver your items soon.</p>
              <p><strong>Order Confirmation:</strong> A confirmation email with your order details has been sent to your inbox.</p>
              
              <!-- User Information Section -->
              <h3 style="color: #031A6B;">Your Information:</h3>
              <p><strong>Name:</strong> ${order.user.name}</p>
              <p><strong>Email:</strong> ${order.user.email}</p>
              <p><strong>Phone:</strong> ${order.user.phone}</p>
              <p><strong>Address:</strong> ${order.user.address}</p>

              <!-- Order Details Section -->
              <h3 style="color: #031A6B;">Order Details:</h3>
              <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                <thead>
                  <tr>
                    <th style="padding: 10px; text-align: left; background-color: #FE9400; color: white; border: 1px solid #ddd;">Product</th>
                    <th style="padding: 10px; text-align: left; background-color: #FE9400; color: white; border: 1px solid #ddd;">Price</th>
                    <th style="padding: 10px; text-align: left; background-color: #FE9400; color: white; border: 1px solid #ddd;">Quantity</th>
                    <th style="padding: 10px; text-align: left; background-color: #FE9400; color: white; border: 1px solid #ddd;">Total</th>
                  </tr>
                </thead>
                <tbody>
                  ${productDetailsHtml}
                </tbody>
              </table>

              <!-- Pricing Information -->
              <div style="margin-top: 20px; padding: 10px; background-color: #f7f7f7; border-radius: 5px;">
                <p><strong>Tax:</strong> $${taxAmount}</p>
                <p style="text-align: right; font-size: 1.2em; font-weight: bold; color: #031A6B;">
                  <strong>Total Amount:</strong> $${totalAmount}
                </p>
              </div>
            </div>
            <div style="text-align: center; color: #777; font-size: 12px; margin-top: 20px;">
              <p>We hope you love your purchase. Thank you for choosing Pawdailies!</p>
            </div>
          </div>
        </body>
      </html>
    `;
    await sendEmail(email, subject, text, html);

    return res.json({
      message: "Order Received Successfully",
      success: true,
    });
  } catch (err) {
    console.log("Error in sending thank you email:", err.message);
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};
