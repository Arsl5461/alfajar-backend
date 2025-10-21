const sgMail = require('@sendgrid/mail');

// Set API Key
sgMail.setApiKey(`${process.env.ORDERS_EMAIL_SERVICE_API_KEY}`);

const sendEmail = async (to, subject, text, html) => {
    console.log(to, subject, text, html);  // Logs to console for debugging
  try {
    const msg = {
      to, 
      from: {
        email: `${process.env.ORDERS_EMAIL}`,
        name: 'Orders - Pawdailies' 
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
