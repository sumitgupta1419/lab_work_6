// Import packages
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

// Configure environment variables
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// PORT from .env
const PORT = process.env.PORT || 3000;

// ================== DATABASE CONNECTION ==================
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));

// ================== ROUTES ==================

// Home Route
app.get("/", (req, res) => {
  res.send("Lab 06: Backend running and GitHub push successful");
});

// About Route
app.get("/about", (req, res) => {
  res.send("Name: YOUR_NAME | Enrollment: YOUR_ENROLLMENT | Section: YOUR_SECTION");
});

// Health Check Route
app.get("/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

// Sample API Route
app.get("/api/message", (req, res) => {
  res.json({
    message: "Hello from Backend API",
    success: true
  });
});

// ================== START SERVER ==================
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});