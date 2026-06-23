
import nodemailer from "nodemailer";
import dotenv from "dotenv/config";
export const sendOTPMAIL  = async (otp, email) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    const mailConfigurations = {
      from: process.env.MAIL_USER,
      to: email,
      subject: "Password Reset OTP",
      html: `<p>Your OTP for password reset is <b>${otp}</b></p>`,
    };

    await transporter.sendMail(mailConfigurations);

    console.log("✅ OTP sent successfully to:", email);
  } catch (error) {
    console.error("❌ OTP Mail Error:", error.message);
    throw error; // controller handle karega
  }
};

export default sendOTPMAIL;




