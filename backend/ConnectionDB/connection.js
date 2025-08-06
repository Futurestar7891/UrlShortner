import mongoose from "mongoose";

export const connect = async () => {
  try {
    await mongoose.connect(process.env.DB);
    console.log(" Database connected successfully");
  } catch (error) {
    console.error("Database connection failed:", error);
  }
};
