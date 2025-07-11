import { User } from "../models/User.model.js";
import { asynchandler } from "../utils/AsyncHandler/AsyncHandler.js";
import ApiResponse from "../utils/ApiResponse/ApiResponse.js";
import ApiError from "../utils/ApiError/ApiError.js";
import bcrypt from "bcrypt";
import { createAccessToken } from "../utils/AccessToken/AccessToken.js";
import { createRefreshToken } from "../utils/RefreshToken/RefreshToken.js";

export const registerUser = asynchandler(async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
      throw new ApiError(400,"All fields are required",);
    }

    const userExistsOrNot = await User.findOne({ email: email });
    if (userExistsOrNot) {
      throw new ApiError(400,"User already exist",);
    }

    const hashPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashPassword,
      role,
    });
    return res
      .status(201)
      .json(new ApiResponse(201, user, "User created successfully"));
  } catch (error) {
    throw new ApiError(400,error.message);
  }
});

export const getAllOrganizer = asynchandler(async (req, res) => {
          try {
             const getAllOrganizer = await User.find({ role: "organizer" }); 
             if(!getAllOrganizer){
                throw new ApiError(400,"Organizer not found");
             }
             return res.status(201).json(new ApiResponse(201,getAllOrganizer,"Organizer found successfully"));
          } catch (error) {
            throw new ApiError(400,error.message);
          }
})

export const loginUser = asynchandler(async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new ApiError(402, "All fields are required");
    }

    const user = await User.findOne({ email });
    if (!user) {
      throw new ApiError(400, "User not found");
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      throw new ApiError(402, "Please check Your Password");
    }

    const acessToken = createAccessToken(user);
    const refreshToken = createRefreshToken(user);

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 24 * 60 * 60 * 1000,
    });

    return res.status(201).json(
      new ApiResponse(201, user, "User logged in successfully")
    );
  } catch (error) {
    throw new ApiError(400, error.message); // ✅ Fix: correct order
  }
});


export const logoutUser = asynchandler(async (req, res) => {
  try {
    res.clearCookie("refreshToken",{
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });
    return res
      .status(200)
      .json(new ApiResponse(true, null, "User logged out successfully"));
  } catch (error) {
    throw new ApiError(error.message, 400);
  }
});

export const getprofile = asynchandler(async (req, res) => {
  try {
    const user = req.user;
    return res
      .status(200)
      .json(new ApiResponse(true, user, "User profile fetched successfully"));
  } catch (error) {
    throw new ApiError(error.message, 400);
  }
});

export const getAllUsers = asynchandler(async (req, res) => {
  try {
     const user = req.user;
     if(user.role !== "admin"){
      throw new ApiError(400,"You are not authorized to access this route");
     }
     const getAllUsers = await User.find();
     return res.status(201).json(new ApiResponse(201,getAllUsers,"Users fetched successfully"));
  } catch (error) {
     throw new  ApiError(400,error.message);
  }
})




 
