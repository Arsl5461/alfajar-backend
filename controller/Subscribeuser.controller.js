const { response } = require("express");
const SubscribeUser = require("../model/Subscrubeuser.model");
const sendEmail = require("../utils/subscribeEmailService");

exports.subscribe = async (req, res) => {
  try {
    const { email } = req.body;
    const subject = "Subscribed Successfully Pawdailies!";
    const text = `Subscribed`;
    const html = `
    <html>
      <body style="font-family: Arial, sans-serif; background-color: #f3f4f7; margin: 0; padding: 0;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 20px;">
          <div style="background-color: #031A6B; color: #ffffff; padding: 15px; text-align: center; border-radius: 8px;">
            <h1>Welcome To <u>Pawdailies</u> !</h1>
          </div>
          <div style="padding: 20px;">
            <h2 style="color: #031A6B;">Thanks for Subscribing!</h2>
            <p>You're all set! We’re thrilled to keep you updated with the latest deals and products.</p>
            <p><strong>Exclusive Offer:</strong> Get 20% off on your first order!.</p>
          </div>
          <div style="text-align: center; color: #777; font-size: 12px; margin-top: 20px;">
            <p>If you no longer wish to receive these emails, <a href="#">unsubscribe here</a>.</p>
          </div>
        </div>
      </body>
    </html>`
    const findedUser = await SubscribeUser.findOne({email})
    if(findedUser){
        return res.json({
            message:"Email already exist!",
            success:false,
            status:400
        })
    }
    const user =await SubscribeUser.create(req.body)
    sendEmail(email, subject, text, html);
    return res.json({
      message: "Subscribed Sucessfully",
      success: true,
    });
  } catch (err) {
    console.log(err.message);
  }
};
