import { asynchandler } from "../utils/AsyncHandler/AsyncHandler.js";
import { Event } from "../models/Event.model.js";
import ApiResponse from "../utils/ApiResponse/ApiResponse.js";
import ApiError from "../utils/ApiError/ApiError.js";
import { uploadOnCloudinery } from "../utils/Cloudinery/uploadCloudinery.js";

export const createEvent = asynchandler(async (req, res) => {
  try {
    const {
      Event_title,
      Description,
      eventdate,
      Time,
      location,
      Category,
      Price,
      Organizer,
    } = req.body;
    if (
      !Event_title ||
      !Description ||
      !eventdate ||
      !Time ||
      !location ||
      !Category ||
      !Price ||
      !Organizer
    ) {
      throw new ApiError(400, "All fields are required");
    }
    if (!req.file || !req.file.path) {
      throw new ApiError(400, "Image not found");
    }

    const fileUrl = await uploadOnCloudinery(req.file.path);

    if (!fileUrl) {
      throw new ApiError(400, "Image not uploaded");
    }

    const event = await Event.create({
      Event_title,
      Description,
      Date: eventdate,
      Time,
      location,
      Category,
      Price,
      Organizer,
      image: fileUrl.secure_url,
    });
    return res
      .status(201)
      .json(new ApiResponse(true, event, "Event created successfully"));
  } catch (error) {
    throw new ApiError(400, error.message);
  }
});

export const updateEvents = asynchandler(async (req, res) => {
  try {
    const {
      Event_title,
      Description,
      Date,
      Time,
      location,
      Category,
      Price,
      Organizer,
      eventId,
    } = req.body;
    // 1. Validate input
    if (!eventId) {
      throw new ApiError(400, "Event ID is required");
    }

    const event = await Event.findById(eventId);
    if (!event) {
      throw new ApiError(404, "Event not found");
    }

    // 2. Handle file upload (if any)
    if (req.file?.path) {
      const fileUrl = await uploadOnCloudinery(req.file.path);

      if (!fileUrl || !fileUrl.secure_url) {
        throw new ApiError(500, "Image upload failed");
      }

      event.image = fileUrl.secure_url;
    }

    // 3. Update only provided fields (optional chaining or fallback to old values)
    event.Event_title = Event_title ?? event.Event_title;
    event.Description = Description ?? event.Description;
    event.Date = Date ?? event.Date;
    event.Time = Time ?? event.Time;
    event.location = location ?? event.location;
    event.Category = Category ?? event.Category;
    event.Price = Price ?? event.Price;
    event.Organizer = Organizer ?? event.Organizer;

    await event.save();

    return res
      .status(200)
      .json(new ApiResponse(true, event, "Event updated successfully"));
  } catch (error) {
    console.error("Update Error:", error);
    throw new ApiError(500, error.message || "Server Error");
  }
});

export const deleteEvent = asynchandler(async (req, res) => {
  try {
    const { eventId } = req.query;
    if (!eventId) {
      throw new ApiError(400, "eventId is required");
    }

    const event = await Event.findByIdAndDelete(eventId);
    if (!event) {
      throw new ApiError(400, "Event not found");
    }
    return res
      .status(201)
      .json(new ApiResponse(true, event, "Event deleted successfully"));
  } catch (error) {
    throw new ApiError(400, error.message);
  }
});

export const getEvents = asynchandler(async (req, res) => {
  try {
    const user = req.user;
    const query = user.role === "admin" ? {} : { _id: user._id };
    const evets = await Event.find(query);
    return res
      .status(201)
      .json(new ApiResponse(true, evets, "Events fetched successfully"));
  } catch (error) {
    throw new ApiError(400, error.message);
  }
});
