import mongoose from "mongoose";

const connectDB = async () => {
  try {
    console.log("Connecting to:", process.env.MONGO_URI);

    // Mongoose settings are now simplified as old options are deprecated
    await mongoose.connect(process.env.MONGO_URI); 

    console.log("MongoDB Connected Successfully!");
  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
  }
};

export default connectDB;