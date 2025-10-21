const sgMail = require('@sendgrid/mail');

// Set API Key
sgMail.setApiKey(`${process.env.MERCHANT_EMAIL_KEY}`);
const sendEmail = async (to, subject, text, html) => {
    console.log(to, subject, text, html);  
  try {
    const msg = {
      to, 
      from: {
        email: `${process.env.MERCHANT_EMAIL}`,
        name: 'ThankYou! - Merchant Pet Daily Kit' 
      },
      subject,
      text,
      html,
    };

    const response = await sgMail.send(msg);
    console.log('Email sent successfully:', response);
  } catch (error) {
    console.error('Error sending email:', error.response ? error.response.body : error.message);
  }
};

module.exports = sendEmail;
