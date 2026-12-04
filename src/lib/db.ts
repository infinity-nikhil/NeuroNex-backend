import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async() => {
    try {
        const res = await mongoose.connect(process.env.DATABASE_URL as string);
        console.log("MongoDB connected: " + res.connection.host);
    } catch (error) {
        console.log("MongoDB connection error:", error);
        process.exit(1);
    }
}

export default connectDB;