import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import pool from '../author/Utils/db.js';
import blogRoute from './routes/blogRoute.js';
import { v2 as cloudinary } from 'cloudinary'

const app = express();
const port = process.env.PORT || 5001;

// Cloudinary Config
cloudinary.config({ 
  cloud_name: process.env.CLOUD_NAME, 
  api_key: process.env.CLOUD_API_KEY, 
  api_secret: process.env.CLOUD_API_SECRET
});

// Add route
app.use('/api/v1',blogRoute);

app.listen(port, ()=>{
    console.log(`Server is running on http://localhost:${port}`)
});