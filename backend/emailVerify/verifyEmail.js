import nodemailer from "nodemailer";
import dotenv from "dotenv/config";

export const verifyEmail = async (token, email) => {
    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASS
            }
        });

        const mailConfigurations = {
            from: process.env.MAIL_USER,
            to: email,
            subject: 'Email Verification',
            text: `Hi! There, You have recently visited 
               our website and entered your email.
               Please follow the given link to verify your email
               http://localhost:5173/verify/${token} 
               Thanks`
        };

        const info = await transporter.sendMail(mailConfigurations);
        console.log('Email Sent Successfully');
        console.log(info);
    } catch (error) {
        console.error('Email sending error:', error.message);
    }
}




