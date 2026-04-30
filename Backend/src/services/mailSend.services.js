require("dotenv").config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    type: "OAuth2",
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});
transporter.verify((error, success) => {
  if (error) {
    console.error("Error connecting to email server:", error);
  } else {
    console.log("Email server is ready to send messages");
  }
});

const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"NOTE TAKING" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    });
    console.log("Message sent: %s", info.messageId);
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error("Error sending email:", error);
  }
};
const SendOtpEmail = async (UserEmail, otp) => {
  const subject = "Verify Your Account - NOTE TAKING App";

  const text = `
Hello,

Your OTP for account verification is: ${otp}

This OTP will expire in 5 minutes.

If you did not request this, please ignore this email.

NOTE TAKING Team
`;

  const html = `
  <div style="font-family: Arial, sans-serif; background-color: #f4f6f8; padding: 30px;">
    <div style="max-width: 500px; margin: auto; background: #ffffff; padding: 30px; border-radius: 10px; text-align: center;">
      
      <h2 style="color: #2c3e50;">📒 NOTE TAKING App</h2>
      <p style="font-size: 16px; color: #555;">
        Use the OTP below to verify your account:
      </p>

      <div style="
        display: inline-block;
        margin: 20px 0;
        padding: 15px 30px;
        font-size: 24px;
        font-weight: bold;
        letter-spacing: 5px;
        background-color: #4CAF50;
        color: #ffffff;
        border-radius: 8px;
      ">
        ${otp}
      </div>

      <p style="color: #777; font-size: 14px;">
        ⏳ This OTP will expire in <strong>5 minutes</strong>.
      </p>

      <hr style="margin: 25px 0; border: none; border-top: 1px solid #eee;" />

      <p style="font-size: 12px; color: #999;">
        If you did not request this email, please ignore it.
      </p>

    </div>
  </div>
  `;

  await sendEmail(UserEmail, subject, text, html);
};
module.exports = SendOtpEmail;