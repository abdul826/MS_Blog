import mongoose from "mongoose";

const connectDB = async ()=>{
    try {
        mongoose.connect(process.env.MONGO_URL,{
            dbName: "MS_Blog"
        })
        console.log("Connect to DB");    
    } catch (error) {
        console.log(error);
    }
}

export default connectDB;