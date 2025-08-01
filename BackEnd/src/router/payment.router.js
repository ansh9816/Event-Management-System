import { Router } from "express";
import { isAuth } from "../middleware/Auth.middleware.js";
 import { Createorder,getRevenue,getTopEventStats,verifyPayment } from "../controller/razorpay.controller.js";
const router = Router();

router.post("/create-order", isAuth, Createorder);
router.post("/verify-payment", verifyPayment);
router.get('/get-revenue',isAuth,getRevenue)
 router.get('/get-top-status',isAuth,getTopEventStats)

export default router;
