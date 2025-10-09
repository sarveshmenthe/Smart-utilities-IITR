import express from "express";
import LostItem from "../models/LostItem.js";

const router = express.Router();

// Add a lost item
router.post("/", async (req, res) => {
  try {
    const item = new LostItem(req.body);
    await item.save();
    res.json({ message: "Item added successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all lost items
router.get("/", async (req, res) => {
  const items = await LostItem.find();
  res.json(items);
});

export default router;
