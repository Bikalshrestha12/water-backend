// const nodemailer = require("nodemailer");

// const sendEmail = async (options) => {
//   const transporter = nodemailer.createTransport({
//     host: process.env.SMTP_HOST,
//     port: process.env.SMTP_PORT,
//     auth: {
//       user: process.env.SMTP_EMAIL,
//       pass: process.env.SMTP_PASSWORD,
//     },
//   });

//   const message = {
//     from: `${process.env.FROM_NAME} <${process.env.FROM_EMAIL}>`,
//     to: options.email,
//     subject: options.subject,
//     text: options.message,
//     html: options.html,
//   };

//   const info = await transporter.sendMail(message);

//   console.log("Message sent: %s", info.messageId);
// };

// module.exports = sendEmail;

const nodemailer = require("nodemailer");

const sendEmail = async ({ email, subject, message, html }) => {
  return new Promise((resolve, reject) => {
    // Create transporter using environment variables
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // your Gmail address
        pass: process.env.EMAIL_PASS, // App Password, not normal password
      },
    });

    // Mail options
    const mailOptions = {
      from: `${process.env.FROM_NAME} <${process.env.EMAIL_USER}>`,
      to: email,
      subject: subject,
      text: message,
      html: html,
    };

    // Send email
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error("Error sending email:", error);
        return reject({ message: "An error occurred", error });
      }
      console.log("Email sent:", info.response);
      return resolve({ message: "Email sent successfully" });
    });
  });
};

module.exports = sendEmail;
