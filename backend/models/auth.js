import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    password: {type: String, unique: true},
    role: {
      type: String,
      default: "user", // user | admin
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);