import mongoose, { connect } from "mongoose";
import { MONGODB_URL } from "./serverConfig.js";
const connectDB=async ()=>{
    try {
       await mongoose.connect(MONGODB_URL);
        console.log("Database connected successfully");
    } catch (error) {
           console.log("Database connection failed:", error.message);
    process.exit(1); 
    }
}
export default connectDB;