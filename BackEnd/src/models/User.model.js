import mongoose,{Schema} from "mongoose";


const UserSchema = new Schema({
     name:{
        type:String,
        required:true
     },
     email:{
        type:String,
        required:true
     },
     password:{
        type:String,
        required:true
     },
     role:{
        type:String,
        enum:["admin","organizer","attendee"],
        required:true
     }
},{timestamps:true})

export const User = mongoose.model("User",UserSchema)