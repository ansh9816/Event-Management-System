import express from "express";
import { assignEvent, getEvenetById } from "../controller/AssignEvents.controller.js";
import { isAuth } from "../middleware/Auth.middleware.js";

const router = express();

router.post("/assign-event", isAuth, assignEvent);
router.get("/get-assign-event", isAuth, getEvenetById);
export default router;
