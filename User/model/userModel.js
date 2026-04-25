import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    image: {
      type: String, // store image URL
      default: ""
    },
    instagram: {
      type: String,
      default: ""
    },
    facebook: {
      type: String,
      default: ""
    },
    linkedin: {
      type: String,
      default: ""
    },
    bio: {
      type: String,
      maxlength: 500,
      default: ""
    }
},{
    timestamps:true
});

const User = mongoose.model("User",userSchema)

export default User;