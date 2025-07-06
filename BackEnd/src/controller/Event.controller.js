

   import { asynchandler } from "../utils/AsyncHandler/AsyncHandler.js";
   import { Event } from "../models/Event.model.js";
   import ApiResponse from "../utils/ApiResponse/ApiResponse.js";
   import ApiError from "../utils/ApiError/ApiError.js";


     export const createEvent =  asynchandler(async (req, res) => {
           try {
               
           } catch (error) {
              throw new ApiError(400, error.message)
           }
     })