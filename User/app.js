import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import connectDB from './Utils/db.js';
import userRoute from './routes/userRoute.js';
import { loginUser } from "./controller/userController.js";
import { v2 as cloudinary } from 'cloudinary'

const app = express();
const port = process.env.PORT || 8001;

app.use(express.json());

// DB connection
connectDB();

// Cloudinary Config
cloudinary.config({ 
  cloud_name: process.env.CLOUD_NAME, 
  api_key: process.env.CLOUD_API_KEY, 
  api_secret: process.env.CLOUD_API_SECRET
});

// app.post('/api/v1/login', loginUser);
// USer ROute
app.use('/api/v1', userRoute);

 app.listen(port, ()=>{
    console.log(`Server is running on ${port}`)
 });