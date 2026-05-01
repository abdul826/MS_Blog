import express from "express";
import { fetchAllBlogs, fetchSingleBlog } from "../controller/blogController.js";

const router = express.Router();

router.get('/allblog',fetchAllBlogs);
router.get('/singleblog/:id',fetchSingleBlog);

export default router;