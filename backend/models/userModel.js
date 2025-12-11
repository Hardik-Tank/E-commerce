import mongoose, { Types } from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    // lastname: { type: String, required: true },
    // profilepic: { type: String, default: "" }, // cloudinary img
    // profilepicpublicId: { type: String, default: "" }, // delete cloudinary img
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: {
      type: Number,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    answer: {
      type: String,
      required: true,
    },
    role: {
      type: Number,

      default: 0,
      // 0 = user and 1 = admin
    },
  },
  { timestamps: true }
);

export default mongoose.model("user", userSchema);
