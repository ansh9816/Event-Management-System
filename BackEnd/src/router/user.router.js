import {Router} from "express"
import { registerUser,loginUser,logoutUser, getprofile, getAllOrganizer,getAllUsers } from "../controller/User.controller.js"
import { isAuth } from "../middleware/Auth.middleware.js"
const router = Router()

router.post("/register",registerUser)
router.post("/login",loginUser)
router.get("/logout",logoutUser)
router.get('/getprofile',isAuth,getprofile)
router.get('/allorganizer',getAllOrganizer)
router.get('/get-all-users',isAuth,getAllUsers)

export default router