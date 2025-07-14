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

// export const loginUser = asynchandler(async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     if (!email || !password) {
//       throw new ApiError(402, "All fields are required");
//     }

//     const user = await User.findOne({ email });
//     if (!user) {
//       throw new ApiError(400, "User not found");
//     }

//     const isPasswordMatch = await bcrypt.compare(password, user.password);
//     if (!isPasswordMatch) {
//       throw new ApiError(402, "Please check Your Password");
//     }

//     const acessToken = createAccessToken(user);
//     const refreshToken = createRefreshToken(user);


//     res.cookie("acessToken", acessToken, {
//       httpOnly: true,
//       secure: true,
//       sameSite: "none",
//       maxAge: 24 * 60 * 60 * 1000,
//     });

//     res.cookie("refreshToken", refreshToken, {
//       httpOnly: true,
//       secure: true,
//       sameSite: "none",
//       maxAge: 24 * 60 * 60 * 1000,
//     });

//     return res.status(201).json(
//       new ApiResponse(201, {user,acessToken}, "User logged in successfully")
//     );
//   } catch (error) {
//     throw new ApiError(400, error.message); // ✅ Fix: correct order
//   }
// });



export const loginUser = asynchandler(async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new ApiError(400, "All fields are required");
    }

    const user = await User.findOne({ email });
    if (!user) {
      throw new ApiError(404, "User not found");
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      throw new ApiError(400, "Incorrect password");
    }

    const accessToken = createAccessToken(user);
    const refreshToken = createRefreshToken(user);

    // ✅ Set refresh token in HttpOnly cookie
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    

    return res.status(201).json(
      new ApiResponse(201, { user, accessToken }, "User logged in successfully")
    );
  } catch (error) {
    throw new ApiError(400, error.message);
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
      .json(new ApiResponse(201, null, "User logged out successfully"));
  } catch (error) {
    throw new ApiError(error.message, 400);
  }
});




export const getprofile = asynchandler(async (req, res) => {
  try {
    const user = req.user;
    const authenticatedUser = await User.findById(user._id).populate({
      path:"favorate_events",
      populate :[
         {path:"Category"},
         {path:"Organizer"}
      ]
      
    }).populate("registered_attendees")
    return res
      .status(200)
      .json(new ApiResponse(201, authenticatedUser, "User profile fetched successfully"));
  } catch (error) {
    throw new ApiError(400, error.message);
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


export const toggleFavorite = asynchandler(async (req, res) => {
  try {
    const { eventId } = req.query;
    const user = req.user;

    // Check if user is attendee
    if (user.role !== "attendee") {
      throw new ApiError(403, "Only attendees can manage favorite events");
    }

    // Fetch user from DB to get the latest favorate_events
    const existingUser = await User.findById(user._id);

    if (!existingUser) {
      throw new ApiError(404, "User not found");
    }

    const alreadyFavorited = existingUser.favorate_events.includes(eventId);

    let updatedUser;

    if (alreadyFavorited) {
      // Remove from favorites
      updatedUser = await User.findByIdAndUpdate(
        user._id,
        { $pull: { favorate_events: eventId } },
        { new: true }
      );
    } else {
      // Add to favorites
      updatedUser = await User.findByIdAndUpdate(
        user._id,
        { $addToSet: { favorate_events: eventId } },
        { new: true }
      ).populate({ path: "favorate_events" });
    }

    return res.status(200).json(
      new ApiResponse(
        200,
        updatedUser,
        alreadyFavorited ? "Event removed from favorites" : "Event added to favorites"
      )
    );
  } catch (error) {
    throw new ApiError(400, error.message);
  }
});


export const EditUserProfile = asynchandler(async (req, res) => {
        try {
          const {name,email,password} = req.body;
          const user = req.user;
          const updatedUser = await User.findByIdAndUpdate(user._id,{name,email,password},{new:true});
          return res.status(200).json(new ApiResponse(200,updatedUser,"User profile updated successfully"));
        } catch (error) {
           throw new ApiError(400,error.message);
        }
})


export const refreshAccessToken = asynchandler(async (req, res) => {
  const token = req.cookies.refreshToken;

  if (!token) {
    throw new ApiError(401, "Unauthorized: No refresh token found");
  }

  try {
    const decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
    const user = await User.findById(decoded.id);

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    const newAccessToken = createAccessToken(user);

    return res.status(200).json(
      new ApiResponse(200, { accessToken: newAccessToken }, "Access token refreshed")
    );
  } catch (err) {
    throw new ApiError(401, "Invalid or expired refresh token");
  }
});





 
