const sgMail = require('@sendgrid/mail');

// Set API Key
sgMail.setApiKey(`${process.env.MERCHANT_EMAIL_KEY}`);

const sendEmail = async (email, subject, text, html) => {
  console.log(email, subject, text, html);
  try {
    const msg = {
      to: email,
      from: {
        email: `${process.env.MERCHANT_EMAIL}`,
        name: 'OTP - Merchant Pet Daily Kit' 
      },
      subject,
      text,
      html,
    };
    await sgMail.send(msg);
    console.log("Email sent successfully");
  } catch (error) {
    console.error(
      "Error sending email:",
      error.response ? error.response.body : error.message
    );
  }
};

module.exports=sendEmail;