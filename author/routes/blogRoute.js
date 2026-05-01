import express from "express";
import isAuth from '../middleware/isAuth.js'
import upload from "../middleware/multer.js";
import { createBlog, deleteBlog, updateBlog } from "../controller/blogController.js";
const router = express.Router();


router.post('/blog/new', isAuth, upload.single('image'), createBlog);
router.put('/blog/:id', isAuth, upload.single('image'), updateBlog);
router.delete('/blog/:id', isAuth, upload.single('image'), deleteBlog);

export default router;