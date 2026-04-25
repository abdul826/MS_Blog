import User from "../model/userModel.js";
import jwt from 'jsonwebtoken';
import TryCatch from "../Utils/TryCatch.js";
import { v2 as cloudinary } from 'cloudinary'
import getDataUri from "../Utils/dataUri.js";

export const loginUser = TryCatch(async (req, res) => {
  const { email, name } = req.body;

  if (!email || !name) {
    return res.status(400).json("Fields are required");
  }

  let user = await User.findOne({ email });

  // 🔥 upload image if exists
  let imageUrl = "";

  if (req.file) {
    const fileUri = getDataUri(req.file);

    const uploadResult = await cloudinary.uploader.upload(fileUri.content, {
      folder: "users",
    });

    imageUrl = uploadResult.secure_url;
  }

  if (!user) {
    user = new User({
      email,
      name,
      image: imageUrl,
    });

    await user.save();
  } else {
    return res.status(400).json("User already exists");
  }

  const token = jwt.sign({ user: { _id: user._id } }, process.env.JWT_SECRET, {
    expiresIn: "5d",
  });

  return res.status(200).json({
    message: "User created successfully",
    token,
    user,
  });
});


export const myProfile = TryCatch(async(req,res)=>{
    const user = req.rootUser;
    res.json(user)
});

export const getSingleUser = TryCatch(async(req,res)=>{
    const user = await User.findById(req.params.id);
    if(!user){
        return res.status(400).json({
            message:"User not found with this id"
        });
    }
    return res.status(200).json(user);
});

export const updateUser = TryCatch(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({
      message: "User not found with this id"
    });
  }

  const updatedUser = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,        // return updated document
      runValidators: true // validate schema rules
    }
  );

  return res.status(200).json({
    message: "User updated successfully",
    user: updatedUser
  });
});

export const deleteUser = TryCatch(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({
      message: "User not found with this id"
    });
  }

  await User.findByIdAndDelete(req.params.id);

  return res.status(200).json({
    message: "User deleted successfully"
  });
});