import express from "express";
import { deleteUser, getSingleUser, loginUser, myProfile, updateUser } from "../controller/userController.js";
import isAuth from "../middleware/isAuth.js";
import upload from "../middleware/multer.js";

const router = express.Router();

// console.log("Route file is working");

router.post('/login', upload.single("image"), loginUser)
router.get('/me', isAuth, myProfile);
router.get('/user/:id', getSingleUser);
router.put('/user/:id', isAuth,updateUser);
router.delete('/user/:id', isAuth,deleteUser);


export default router;