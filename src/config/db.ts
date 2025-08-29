import mongoose from "mongoose";
import { ENV } from "./env";

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(ENV.DB_HOST);
    console.log(`🌿 MongoDB connected ${connection.connection.host}`);
  } catch (error) {
    console.error("❌ Error connecting to MongoDB:", error);
    throw error;
  }
};

export default connectDB;
