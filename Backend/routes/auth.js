import express from "express";
import jwt from "jsonwebtoken";
import Student from "../models/Student.js";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();

// Student Signup (for testing)
router.post("/signup", async (req, res) => {
  try {
    const { studentId, password } = req.body;
    const student = new Student({ studentId, password });
    await student.save();
    res.json({ message: "Student created" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  const { studentId, password } = req.body;
  const student = await Student.findOne({ studentId });

  if (!student || !(await student.comparePassword(password)))
    return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign({ id: student._id }, process.env.JWT_SECRET, {
    expiresIn: "2h",
  });

  res.json({ token });
});

export default router;
