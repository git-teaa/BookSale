import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Bağlantı oldu");
  } catch (error) {
    console.log("Bağlantı olmadı hata var");
    throw error;
  }
}

export default connectDB;