import mongoose from "mongoose";

const carSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    brand: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    year: {
      type: Number,
      required: true,
    },

    mileage: {
      type: Number,
      default: 0,
    },

    fuel: {
      type: String,
    },

    transmission: {
      type: String,
    },

    color: {
      type: String,
    },

    engine: {
      type: String,
    },

    image: {
      type: String,
    },

    description: {
      type: String,
    },
    status: {
      type: String,
      enum: ["Available", "Reserved", "Sold"],
      default: "Available",
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Car", carSchema);
