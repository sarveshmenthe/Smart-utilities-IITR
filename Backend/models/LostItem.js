import mongoose from "mongoose";

const lostItemSchema = new mongoose.Schema({
  title: String,
  description: String,
  imageUrl: String,
  date: { type: Date, default: Date.now },
  foundBy: String
});

export default mongoose.model("LostItem", lostItemSchema);
