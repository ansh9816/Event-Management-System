import { Enquiry } from "../models/Enquiry.model.js";
import { sendVerificationEmail } from "../utils/Nodemailer/sendverificationemail.js";
import { asynchandler } from "../utils/AsyncHandler/AsyncHandler.js";
import ApiResponse from "../utils/ApiResponse/ApiResponse.js";
import ApiError from "../utils/ApiError/ApiError.js";

export const createEnquiry = async (req, res) => {
  try {
    const { name, email, phone, address, subject, message } = req.body;

    if (!name || !email || !phone || (!message && !address)) {
      return res.status(400).json({
        success: false,
        message: "Name, email, phone and message are required",
      });
    }

    const enquirySubject = subject || "Event Hosting Enquiry";
    const enquiryMessage = message || address;

    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      ...(address ? { address } : {}),
      subject: enquirySubject,
      message: enquiryMessage,
    });

    await sendVerificationEmail({
      to: process.env.SMTP_EMAIL,
      subject: enquirySubject,
      name,
      email,
      phone,
      message: enquiryMessage,
    });

    return res.status(201).json({
      success: true,
      message: "Your enquiry has been submitted successfully.",
      enquiry,
    });
  } catch (error) {
    console.error("Create enquiry error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const verifyEnquiry = async (req, res) => {
  return res.status(200).json({
    message: "Verification is disabled.",
  });
};

export const getAllEnquiry = asynchandler(async (req, res) => {
  const enquiries = await Enquiry.find();

  if (!enquiries) {
    throw new ApiError(400, "Enquiry not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, enquiries, "Enquiries fetched successfully"));
});