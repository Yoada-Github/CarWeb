import mongoose from "mongoose";

const carSchema = new mongoose.Schema(
  {
    name: String,
    brand: String,
    price: Number,
    year: Number,
    fuel: String,
    transmission: String,
    image: String,
    description: String,
  },
  { timestamps: true }
);

export default mongoose.model("Car", carSchema);