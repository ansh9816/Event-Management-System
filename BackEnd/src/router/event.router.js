import {Router} from "express";
import {isAuth} from "../middleware/Auth.middleware.js";
import {upload} from "../middleware/Multer.middleware.js";
import { createEvent } from "../controller/Event.controller.js";
 const router = Router();
 
 router.post("/create-event", isAuth, upload.single("file"),createEvent)


 export default router
  