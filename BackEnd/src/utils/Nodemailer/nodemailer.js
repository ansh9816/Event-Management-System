import nodemailer from "nodemailer";

export const sendOtpToMail = async ({
  user,
  email,
  subject,
  message,
  otp,
  password,
  type,
}) => {
  const smtpEmail = process.env.SMTP_EMAIL?.trim();
  const smtpPassword = process.env.SMTP_PASSWORD?.replace(/\s/g, "").trim();

  if (!smtpEmail || !smtpPassword) {
    throw new Error("SMTP credentials are missing");
  }

  console.log("SMTP EMAIL:", smtpEmail);
  console.log("SMTP PASSWORD EXISTS:", !!smtpPassword);
  console.log("SMTP PASSWORD LENGTH:", smtpPassword.length);

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: smtpEmail,
      pass: smtpPassword,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  const isPasswordType = type === "password";
  const credential = isPasswordType ? password : otp;

  const info = await transporter.sendMail({
    from: `"Event Management System" <${smtpEmail}>`,
    to: email,
    subject:
      subject ||
      (isPasswordType
        ? "Your Event Management Login Password"
        : "Your Verification Code"),
    text:
      message ||
      `Your ${isPasswordType ? "password" : "OTP"} is ${credential}`,
  });

  console.log("Email sent:", info.messageId);

  return info;
};