const sgMail = require('@sendgrid/mail');

// Set API Key
sgMail.setApiKey(`${process.env.OTP_EMAIL_SERVICE_API_KEY}`);

const sendEmail = async (email, subject, text, html) => {
  console.log(email, subject, text, html);
  try {
    const msg = {
      to: email,
      from: {
        email: `${process.env.OTP_EMAIL}`,
        name: 'OTP - Pawdailies' 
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