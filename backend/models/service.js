import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  image: String
});

export default mongoose.model("Service", serviceSchema);
