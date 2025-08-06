import mongoose from "mongoose";

const connectDB = async()=>{
    mongoose.connect("mongodb://localhost:27017/taskmanager");
    console.log("Database connected successfully");
}

export default connectDB