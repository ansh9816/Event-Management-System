import dotenv from "dotenv"
dotenv.config({
    path:"./.env"
}) 
import ApiError from "./utils/ApiError/ApiError.js"
import userRouter from "./router/user.router.js"
import  express from "express"
import { connectDB } from "./dbconfig/ConnectDb.js"
import cookieParser from "cookie-parser"
import cors from "cors"
 
const PORT = process.env.PORT || 6000
const app = express();

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(cors(
    {
        origin:"http://localhost:3000",
        credentials:true
    }
))

app.use("/api/v1/user",userRouter)
app.use((err, req, res, next) => {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }
  return res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
});
    app.listen(PORT,async()=>{
        try {
            await connectDB()
            console.log(`Server is running on port ${PORT}`)
        } catch (error) {
            console.log("error",error)
        }
    })

 
