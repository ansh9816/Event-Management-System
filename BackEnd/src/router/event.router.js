import {Router} from "express";
import {isAuth} from "../middleware/Auth.middleware.js";
import {upload} from "../middleware/Multer.middleware.js";
import { createEvent,updateEvents,getEvents,deleteEvent, getEventById, filterEvents, Registed_Attendees } from "../controller/Event.controller.js";
 const router = Router();

 router.post("/create-event", isAuth, upload.single("file"),createEvent)
 router.put("/update-event",isAuth,upload.single("file"),updateEvents)
 router.delete("/delete-event",isAuth,deleteEvent)
 router.get("/get-events",isAuth,getEvents)
 router.get("/get-event-byid",isAuth,getEventById)
 router.get("/filter-events",isAuth,filterEvents)
 router.get("/add-register-event",isAuth,Registed_Attendees)

 export default router
  