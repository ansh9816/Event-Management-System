import nodemailer from "nodemailer";
import ApiError from "../ApiError/ApiError.js";

export const sendOtpToMail = async (options) => {

     console.log("options",options)

     console.log(process.env.FROM_EMAIL,process.env.FROM_NAME,process.env.SMTP_HOST,process.env.SMTP_PORT,process.env.SMTP_EMAIL,process.env.SMTP_PASSWORD)
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="text-align: center; color: #4A00E0;">🔐 Admin Login OTP Verification</h2>
        <p>Dear Admin,</p>
        <p>You requested to log in to the <strong>Event Management System</strong>.</p>
        <p>Please use the following One Time Password (OTP) to complete your login:</p>
        <div style="text-align: center; margin: 20px 0;">
          <span style="font-size: 28px; font-weight: bold; color: #4A00E0; letter-spacing: 5px;">${options?.otp}</span>
        </div>
        <p>This OTP is valid for <strong>5 minutes</strong>. Do not share this code with anyone.</p>
        <p>If you did not initiate this request, please secure your account immediately.</p>
        <br />
        <p style="font-size: 14px; color: #888;">Regards,<br/>Event Management System Team</p>
      </div>
    `;

    const message = {
      from: `${process.env.FROM_NAME} <${process.env.FROM_EMAIL}>`,
      to: options.email,
      subject: options.subject || "Your Admin OTP Code",
      text: options.message || `Your OTP is ${options.otp}`, // fallback plain text
      html: htmlContent,
    };

    await transporter.sendMail(message);
  } catch (error) {
    throw new ApiError(500, error.message);
  }
};
