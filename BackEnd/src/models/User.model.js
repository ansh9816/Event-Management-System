import mongoose, { Schema } from "mongoose";

const UserSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["admin", "organizer", "attendee", "super Admin"],
      required: true,
    },
    organization: {
      type: String,
      required: function () {
        this.role === "admin";
      },
    },
    subscriptionType: {
      type: String,
      enum: ["Monthly", "Yearly", "demo"],
      required: function () {
        this.role === "admin";
      },
    },
    favorate_events: [
      {
        type: Schema.Types.ObjectId,
        ref: "Event",
      },
    ],
    registered_attendees: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Event",
      },
    ],
    expiryDate: {
      type: Date,
      required: function () {
        this.role === "admin";
      },
    },
    status:{
       type:String,
       enum:["Active","inActive", "Expiry Soon","Expired"],
       default:"Active",
       required: function () {
        this.role === "admin";
       }
    },
    monthName:{
      type:String,
      required: function () {
        this.role === "admin";
      }
    },
    dayremaining:{
      type:Number,
      required: function () {
        this.role === "admin";
      }
    },
    price:{
      type:Number,
      required: function () {
        this.role === "admin";
      }
    },

    accountStatus:{
      type:Boolean,
      enum:[true,false],
      default:false,
      required: function () {
        this.role === "admin";
      }
    },
    otp: {
      type: String,
    },
    otpExpiry: {
      type: Date,
    },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", UserSchema);
