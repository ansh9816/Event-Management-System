import { User } from "../models/User.model.js";
import { asynchandler } from "../utils/AsyncHandler/AsyncHandler.js";
import ApiResponse from "../utils/ApiResponse/ApiResponse.js";
import ApiError from "../utils/ApiError/ApiError.js";
import { createAccessToken } from "../utils/AccessToken/AccessToken.js";
import { createRefreshToken } from "../utils/RefreshToken/RefreshToken.js";
import { generateOTP } from "../utils/GenrateOtp/genrateOtp.js";
import { sendOtpToMail } from "../utils/Nodemailer/nodemailer.js";
import { uploadOnCloudinery } from "../utils/Cloudinery/uploadCloudinery.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


/* =========================================================
   REGISTER USER
========================================================= */

export const registerUser = asynchandler(async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      organization,
      phone,
      address,
      membershipType,
      enquiryId,
      organizaionId,
    } = req.body;

    console.log("req.body", req.body);

    // Basic validation
    if (!name || !email || !password || !role || !phone || !address) {
      throw new ApiError(400, "All fields are required");
    }

    // Image validation
    if (!req.file || !req.file.path) {
      throw new ApiError(400, "Image not found");
    }

    // Admin organization validation
    if (role === "admin" && !organization) {
      throw new ApiError(
        400,
        "Organization is required for admin users"
      );
    }

    // Inner attendee validation
    if (
      role === "attendee" &&
      membershipType === "inner" &&
      !organizaionId
    ) {
      throw new ApiError(
        400,
        "Organization ID is required for inner attendees"
      );
    }

    // Outer organizer validation
    if (
      role === "organizer" &&
      membershipType === "outer" &&
      !enquiryId
    ) {
      throw new ApiError(
        400,
        "Enquiry ID is required for outer organizers"
      );
    }

    // Normalize email
    const normalizedEmail = email.trim().toLowerCase();

    // Check existing user
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      throw new ApiError(400, "User already exists");
    }

    // Upload image
    const fileUrl = await uploadOnCloudinery(req.file.path);

    if (!fileUrl || !fileUrl.secure_url) {
      throw new ApiError(400, "Image not uploaded");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Build user data
    const userData = {
      name,
      email: normalizedEmail,
      password: hashedPassword,
      role,
      phone,
      address,
      image: fileUrl.secure_url,
    };

    // Admin
    if (role === "admin") {
      userData.organization = organization;
    }

    // Organizer - outer
    if (
      role === "organizer" &&
      membershipType === "outer"
    ) {
      userData.createdBy = organizaionId;
      userData.enquiryId = enquiryId;
      userData.membershipType = membershipType;
    }

    // Organizer - inner
    if (
      role === "organizer" &&
      membershipType === "inner"
    ) {
      userData.membershipType = membershipType;
    }

    // Attendee
    if (
      role === "attendee" &&
      (membershipType === "inner" ||
        membershipType === "outer")
    ) {
      userData.createdBy = organizaionId;
      userData.membershipType = membershipType;
    }

    console.log("userData", userData);

    // Create user
    const newUser = await User.create(userData);

    try {
      // Send password to user's email
      await sendOtpToMail({
        user: newUser.name,
        email: newUser.email,
        subject: "Your Password for Event Login",
        message: `Dear ${newUser.name}, your PASSWORD for login is: ${password}`,
        password: password,
        type: "password",
      });
    } catch (emailError) {
      // IMPORTANT:
      // Delete the newly created user if email fails.
      await User.findByIdAndDelete(newUser._id);

      console.error(
        "Password email failed:",
        emailError.message
      );

      throw new ApiError(
        500,
        "Account could not be created because the password email could not be sent."
      );
    }

    return res.status(201).json(
      new ApiResponse(
        201,
        {
          newUser,
          email: normalizedEmail,
        },
        "Account created successfully. Password has been sent to your email."
      )
    );

  } catch (error) {
    console.error("Register error:", error.message);

    throw new ApiError(
      error.statusCode || 400,
      error.message || "Registration failed"
    );
  }
});


/* =========================================================
   GET ALL ORGANIZERS
========================================================= */

export const getAllOrganizer = asynchandler(async (req, res) => {
  try {
    const getAllOrganizer = await User.find({
      role: "organizer",
    });

    if (!getAllOrganizer) {
      throw new ApiError(400, "Organizer not found");
    }

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          getAllOrganizer,
          "Organizer found successfully"
        )
      );

  } catch (error) {
    throw new ApiError(400, error.message);
  }
});


/* =========================================================
   LOGIN USER
========================================================= */

export const loginUser = asynchandler(async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new ApiError(400, "All fields are required");
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      throw new ApiError(404, "Please check your email");
    }

    // Super Admin password
    if (user.role === "super Admin") {
      if (password !== user.password) {
        throw new ApiError(400, "Invalid password");
      }
    } else {
      // Regular user password
      const isPasswordMatch = await bcrypt.compare(
        password,
        user.password
      );

      if (!isPasswordMatch) {
        throw new ApiError(400, "Incorrect password");
      }
    }

    // Generate OTP
    const otp = generateOTP();

    const expiry = new Date(
      Date.now() + 5 * 60 * 1000
    );

    user.otp = otp;
    user.otpExpiry = expiry;

    await user.save();

    // Send OTP
    await sendOtpToMail({
      user: user.name,
      email: user.email,
      subject: "Your OTP for Event Login",
      message: `Dear ${user.name}, your OTP for login is: ${otp}. It is valid for 5 minutes.`,
      otp,
      type: "login",
    });

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { email: user.email },
          "OTP sent successfully to your email"
        )
      );

  } catch (error) {
    throw new ApiError(400, error.message);
  }
});


/* =========================================================
   EDIT USER
========================================================= */

export const EditUser = asynchandler(async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      address,
      role,
      userId,
      organizationId,
    } = req.body;

    const user = await User.findOne({
      _id: userId,
    });

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    if (req.file && req.file.path) {
      const fileUrl = await uploadOnCloudinery(
        req.file.path
      );

      if (!fileUrl) {
        throw new ApiError(400, "Image not uploaded");
      }

      user.image = fileUrl.secure_url;
    }

    if (name) user.name = name;
    if (email) user.email = email.trim().toLowerCase();
    if (phone) user.phone = phone;
    if (address) user.address = address;
    if (role) user.role = role;

    await user.save();

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          user,
          "User updated successfully"
        )
      );

  } catch (error) {
    throw new ApiError(400, error.message);
  }
});


/* =========================================================
   DELETE USER
========================================================= */

export const deleteUser = asynchandler(async (req, res) => {
  try {
    const { organizationId, userId } = req.query;

    if (!organizationId || !userId) {
      throw new ApiError(400, "UserIds not found");
    }

    const user = await User.findOne({
      _id: userId,
    });

    if (!user) {
      throw new ApiError(400, "User not found");
    }

    if (req.user.role !== "admin") {
      throw new ApiError(
        400,
        "Only Admin can delete users"
      );
    }

    const DeletedUser = await User.deleteOne({
      _id: userId,
    });

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          DeletedUser,
          "User deleted successfully"
        )
      );

  } catch (error) {
    throw new ApiError(400, error.message);
  }
});


/* =========================================================
   DELETE ADMIN
========================================================= */

export const deleteAdmin = asynchandler(async (req, res) => {
  try {
    const { organizaionId, userID } = req.query;

    if (!organizaionId || !userID) {
      throw new ApiError(400, "UserIds not found");
    }

    const user = await User.findOne({
      _id: userID,
      createdBy: organizaionId,
      role: "admin",
    });

    if (!user) {
      throw new ApiError(400, "User not found");
    }

    if (req.user.role !== "super Admin") {
      throw new ApiError(
        400,
        "Only Super Admin can delete users"
      );
    }

    const DeletedUser = await User.deleteOne({
      _id: userID,
    });

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          DeletedUser,
          "User deleted successfully"
        )
      );

  } catch (error) {
    throw new ApiError(400, error.message);
  }
});


/* =========================================================
   LOGOUT
========================================================= */

export const logoutUser = asynchandler(async (req, res) => {
  try {
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          null,
          "User logged out successfully"
        )
      );

  } catch (error) {
    throw new ApiError(400, error.message);
  }
});


/* =========================================================
   GET PROFILE
========================================================= */

export const getprofile = asynchandler(async (req, res) => {
  try {
    const user = req.user;

    const authenticatedUser = await User.findById(
      user._id
    )
      .populate({
        path: "favorate_events",
        populate: [{ path: "Category" }],
      })
      .populate("registered_attendees");

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          authenticatedUser,
          "User profile fetched successfully"
        )
      );

  } catch (error) {
    throw new ApiError(400, error.message);
  }
});


/* =========================================================
   GET ALL USERS
========================================================= */

export const getAllUsers = asynchandler(async (req, res) => {
  try {
    const user = req.user;

    if (user.role !== "admin") {
      throw new ApiError(
        400,
        "You are not authorized to access this route"
      );
    }

    const getAllUsers = await User.find();

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          getAllUsers,
          "Users fetched successfully"
        )
      );

  } catch (error) {
    throw new ApiError(400, error.message);
  }
});


/* =========================================================
   TOGGLE FAVORITE
========================================================= */

export const toggleFavorite = asynchandler(async (req, res) => {
  try {
    const { eventId } = req.query;
    const user = req.user;

    if (user.role !== "attendee") {
      throw new ApiError(
        403,
        "Only attendees can manage favorite events"
      );
    }

    const existingUser = await User.findById(
      user._id
    );

    if (!existingUser) {
      throw new ApiError(404, "User not found");
    }

    const alreadyFavorited =
      existingUser.favorate_events.includes(eventId);

    let updatedUser;

    if (alreadyFavorited) {
      updatedUser = await User.findByIdAndUpdate(
        user._id,
        {
          $pull: {
            favorate_events: eventId,
          },
        },
        {
          new: true,
        }
      );
    } else {
      updatedUser = await User.findByIdAndUpdate(
        user._id,
        {
          $addToSet: {
            favorate_events: eventId,
          },
        },
        {
          new: true,
        }
      ).populate({
        path: "favorate_events",
      });
    }

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          updatedUser,
          alreadyFavorited
            ? "Event removed from favorites"
            : "Event added to favorites"
        )
      );

  } catch (error) {
    throw new ApiError(400, error.message);
  }
});


/* =========================================================
   EDIT USER PROFILE
========================================================= */

export const EditUserProfile = asynchandler(
  async (req, res) => {
    try {
      const {
        name,
        email,
        phone,
        address,
        currentPassword,
        newPassword,
      } = req.body;

      const user = await User.findById(
        req.user._id
      );

      if (!user) {
        throw new ApiError(404, "User not found");
      }

      if (req.file && req.file.path) {
        const fileUrl = await uploadOnCloudinery(
          req.file.path
        );

        if (!fileUrl) {
          throw new ApiError(
            400,
            "Image not uploaded"
          );
        }

        user.image = fileUrl.secure_url;
      }

      if (currentPassword && newPassword) {
        const isMatch = await bcrypt.compare(
          currentPassword,
          user.password
        );

        if (!isMatch) {
          throw new ApiError(
            400,
            "Current password is incorrect"
          );
        }

        const hashedPassword = await bcrypt.hash(
          newPassword,
          10
        );

        user.password = hashedPassword;
      }

      if (name) user.name = name;

      if (email) {
        user.email = email.trim().toLowerCase();
      }

      if (phone) user.phone = phone;
      if (address) user.address = address;

      const updatedUser = await user.save();

      return res
        .status(200)
        .json(
          new ApiResponse(
            200,
            updatedUser,
            "User profile updated successfully"
          )
        );

    } catch (error) {
      throw new ApiError(400, error.message);
    }
  }
);


/* =========================================================
   REFRESH ACCESS TOKEN
========================================================= */

export const refreshAccessToken = asynchandler(
  async (req, res) => {
    const token = req.cookies.refreshToken;

    if (!token) {
      throw new ApiError(
        401,
        "Unauthorized: No refresh token found"
      );
    }

    try {
      const decoded = jwt.verify(
        token,
        process.env.REFRESH_TOKEN_SECRET
      );

      const user = await User.findById(decoded.id);

      if (!user) {
        throw new ApiError(
          404,
          "User not found"
        );
      }

      const newAccessToken =
        createAccessToken(user);

      return res
        .status(200)
        .json(
          new ApiResponse(
            200,
            {
              accessToken: newAccessToken,
            },
            "Access token refreshed"
          )
        );

    } catch (err) {
      throw new ApiError(
        401,
        "Invalid or expired refresh token"
      );
    }
  }
);


/* =========================================================
   VERIFY OTP
========================================================= */

export const verifyOtp = asynchandler(async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      throw new ApiError(
        400,
        "User not found"
      );
    }

    if (
      user.otp !== otp ||
      !user.otpExpiry ||
      new Date(user.otpExpiry).getTime() <
        Date.now()
    ) {
      throw new ApiError(
        400,
        "Invalid or expired OTP"
      );
    }

    user.otp = null;
    user.otpExpiry = null;

    await user.save();

    const acessToken =
      createAccessToken(user);

    const refreshToken =
      createRefreshToken(user);

    res.cookie(
      "refreshToken",
      refreshToken,
      {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 24 * 60 * 60 * 1000,
      }
    );

    res.cookie(
      "role",
      user.role,
      {
        httpOnly: false,
        secure:
          process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
      }
    );

    if (user.role === "organizer") {
      res.cookie(
        "membershipType",
        user.membershipType,
        {
          httpOnly: false,
          secure:
            process.env.NODE_ENV === "production",
          sameSite: "strict",
          path: "/",
        }
      );
    }

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          {
            user,
            acessToken,
          },
          "Login successful"
        )
      );

  } catch (error) {
    throw new ApiError(400, error.message);
  }
});


/* =========================================================
   RESEND OTP
========================================================= */

export const resendOtp = asynchandler(async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      throw new ApiError(
        400,
        "Email is required"
      );
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      throw new ApiError(
        404,
        "User not found"
      );
    }

    const otp = generateOTP();

    const expiry = new Date(
      Date.now() + 5 * 60 * 1000
    );

    user.otp = otp;
    user.otpExpiry = expiry;

    await user.save();

    await sendOtpToMail({
      user: user.name,
      email: user.email,
      otp,
      type: "login",
      subject: "Your New OTP for Event Login",
      message: `Your new OTP is ${otp}. It is valid for 5 minutes.`,
    });

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          null,
          "New OTP has been sent to your email"
        )
      );

  } catch (error) {
    throw new ApiError(400, error.message);
  }
});


/* =========================================================
   EMAIL VERIFICATION
========================================================= */

export const Emailvarification = asynchandler(
  async (req, res) => {
    try {
      const { email } = req.body;

      if (!email) {
        throw new ApiError(
          400,
          "Email is required"
        );
      }

      const user = await User.findOne({
        email: email.trim().toLowerCase(),
      });

      if (!user) {
        throw new ApiError(
          404,
          "Please Enter Valid Email"
        );
      }

      return res
        .status(200)
        .json(
          new ApiResponse(
            200,
            null,
            "Email verification successful"
          )
        );

    } catch (error) {
      throw new ApiError(400, error.message);
    }
  }
);


/* =========================================================
   CHANGE PASSWORD
========================================================= */

export const changePassword = asynchandler(
  async (req, res) => {
    try {
      const {
        email,
        newpassword,
        confirmPassword,
      } = req.body;

      if (
        !email ||
        !newpassword ||
        !confirmPassword
      ) {
        throw new ApiError(
          400,
          "All fields are required"
        );
      }

      const user = await User.findOne({
        email: email.trim().toLowerCase(),
      });

      if (!user) {
        throw new ApiError(
          404,
          "User not found"
        );
      }

      if (
        newpassword !== confirmPassword
      ) {
        throw new ApiError(
          400,
          "Password and confirm password do not match"
        );
      }

      if (user.role === "super Admin") {
        user.password = newpassword;

        await user.save();

        return res
          .status(200)
          .json(
            new ApiResponse(
              200,
              null,
              "Password changed successfully"
            )
          );
      }

      const hashedPassword =
        await bcrypt.hash(
          newpassword,
          10
        );

      user.password = hashedPassword;

      await user.save();

      return res
        .status(200)
        .json(
          new ApiResponse(
            200,
            null,
            "Password changed successfully"
          )
        );

    } catch (error) {
      throw new ApiError(400, error.message);
    }
  }
);


/* =========================================================
   GET ALL ADMINS
========================================================= */

export const getAllAdmins = asynchandler(
  async (req, res) => {
    try {
      const getAllAdmins = await User.find({
        role: "admin",
      });

      if (
        !getAllAdmins ||
        getAllAdmins.length === 0
      ) {
        throw new ApiError(
          400,
          "Admin not found"
        );
      }

      const currentDate = new Date();

      const adminsWithRemainingDays =
        getAllAdmins.map((admin) => {
          const expiryDate =
            new Date(admin.expiryDate);

          const timeDiff =
            expiryDate - currentDate;

          const remainingDays = Math.max(
            Math.ceil(
              timeDiff /
                (1000 * 60 * 60 * 24)
            ),
            0
          );

          return {
            ...admin._doc,
            dayremaining: remainingDays,
          };
        });

      return res
        .status(200)
        .json(
          new ApiResponse(
            200,
            adminsWithRemainingDays,
            "Admin found successfully"
          )
        );

    } catch (error) {
      throw new ApiError(
        400,
        error.message
      );
    }
  }
);


/* =========================================================
   SUBSCRIPTION STATUS
========================================================= */

export const subscriptionStatus =
  asynchandler(async (req, res) => {
    try {
      const { userID, status } =
        req.body;

      if (!userID) {
        throw new ApiError(
          400,
          "UserId not found"
        );
      }

      const user =
        await User.findById(userID);

      if (!user) {
        throw new ApiError(
          404,
          "User not found"
        );
      }

      user.status = status;

      await user.save();

      return res
        .status(200)
        .json(
          new ApiResponse(
            200,
            { user },
            "Subscription status updated successfully"
          )
        );

    } catch (error) {
      throw new ApiError(
        400,
        error.message
      );
    }
  });


/* =========================================================
   GET ORGANIZER AND ATTENDEE
========================================================= */

export const getOrganizerAndAttendee =
  asynchandler(async (req, res) => {
    try {
      const { organizaionId } =
        req.query;

      const Users = await User.find({
        role: {
          $in: [
            "organizer",
            "attendee",
          ],
        },
      });

      if (!Users) {
        throw new ApiError(
          400,
          "Users not found"
        );
      }

      return res
        .status(200)
        .json(
          new ApiResponse(
            200,
            { Users },
            "Organizer found successfully"
          )
        );

    } catch (error) {
      throw new ApiError(
        400,
        error.message
      );
    }
  });


/* =========================================================
   UPDATE ORGANIZER STATUS
========================================================= */

export const updateOrganizerStatus =
  asynchandler(async (req, res) => {
    try {
      const {
        organizaionId,
        userId,
        status,
      } = req.body;

      if (
        !organizaionId ||
        !userId ||
        !status
      ) {
        throw new ApiError(
          400,
          "All fields are required"
        );
      }

      const user =
        await User.findOne({
          _id: userId,
        });

      if (!user) {
        throw new ApiError(
          400,
          "User not found"
        );
      }

      user.status = status;

      await user.save();

      return res
        .status(200)
        .json(
          new ApiResponse(
            200,
            { user },
            "User status updated successfully"
          )
        );

    } catch (error) {
      throw new ApiError(
        400,
        error.message
      );
    }
  });


/* =========================================================
   GET USER BY ID
========================================================= */

export const getUserById =
  asynchandler(async (req, res) => {
    try {
      const {
        organizationId,
        userId,
      } = req.query;

      if (!userId) {
        throw new ApiError(
          400,
          "userId is required"
        );
      }

      const user =
        await User.findOne({
          _id: userId,
          createdBy: organizationId,
        });

      if (!user) {
        throw new ApiError(
          400,
          "User not found"
        );
      }

      return res
        .status(200)
        .json(
          new ApiResponse(
            200,
            { user },
            "User found successfully"
          )
        );

    } catch (error) {
      throw new ApiError(
        400,
        error.message
      );
    }
  });