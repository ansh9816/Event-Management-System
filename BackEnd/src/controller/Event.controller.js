

   import { asynchandler } from "../utils/AsyncHandler/AsyncHandler.js";
   import { Event } from "../models/Event.model.js";
   import ApiResponse from "../utils/ApiResponse/ApiResponse.js";
   import ApiError from "../utils/ApiError/ApiError.js";
    import { uploadOnCloudinery } from "../utils/Cloudinery/uploadCloudinery.js";
    import { Category } from "../models/Category.model.js";
   
     export const createEvent =  asynchandler(async (req, res) => {
           try {
               const { Event_title, Description, eventdate,Time,location,Category,Price,Organizer } = req.body;
               if(!Event_title || !Description || !eventdate || !Time || !location || !Category || !Price || !Organizer){
                  throw new ApiError(400,"All fields are required");
               }
               if(!req.file || !req.file.path){
                  throw new ApiError(400,"Image not found");
               }
               
               const fileUrl = await uploadOnCloudinery(req.file.path);

               if(!fileUrl){
                  throw new ApiError(400,"Image not uploaded");
               }

                const findCategory = await Category.findOne({Category_name:Category});
                if(!findCategory){
                   throw new ApiError(400,"Category not found");
                }

               const event = await Event.create({
                  Event_title,
                  Description,
                  Date:eventdate,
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
              throw new ApiError(400, error.message)
           }
     })

     
     export const updateEvenets = asynchandler(async (req, res) => {
          try {

               const { Event_title, Description, Date,Time,location,Category,Price,Organizer } = req.body;

             const eventId = req.query;
      

             if(!eventId){
                throw new ApiError(400,"Event id not found");
             }

             const event = await Event.findById(eventId);

             if(!event){
                throw new ApiError(400,"Event not found");
             }

             if(req.file && req.file.path){
                const fileUrl = await uploadOnCloudinery(req.file.path);
                if(!fileUrl){
                   throw new ApiError(400,"Image not uploaded");
                }
                event.image = fileUrl.secure_url;
             }
              
              event.Event_title = Event_title || event.Event_title;
              event.Description = Description || event.Description;
              event.Date = Date || event.Date;
              event.Time = Time || event.Time;
              event.location = location || event.location;
              event.Category = Category || event.Category;
              event.Price = Price || event.Price;
              event.Organizer = Organizer || event.Organizer;
              await event.save();
              return res
                  .status(201)
                  .json(new ApiResponse(true, event, "Event updated successfully"));   

          } catch (error) {
             throw new ApiError(400, error.message)
          }
     })