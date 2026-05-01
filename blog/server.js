import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import pool from './utils/db.js'
import blogRoute from  './routes/blogRoute.js';

const app = express();
const port = process.env.PORT || 5002;

app.use(express.json());

// Blog ROute
app.use('/api/v1', blogRoute);

 app.listen(port, ()=>{
    console.log(`Server is running on ${port}`)
 });