import {Router} from "express"
import { registerUser,loginUser,logoutUser, getprofile } from "../controller/User.controller.js"
import { isAuth } from "../middleware/Auth.middleware.js"
const router = Router()

router.post("/register",registerUser)
router.post("/login",loginUser)
router.get("/logout",logoutUser)
router.get('/getprofile',isAuth,getprofile)

export default router