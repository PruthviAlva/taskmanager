const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const taskRoutes = require("./routes/task.routes");

const app = express();

// ── Middleware ──────────────────────────────────────────────────────
app.use(cors({
  origin: [
    "http://localhost:3000",
    "https://taskmanager-kohl-mu.vercel.app"  
  ]
}));
// Note: We do NOT use express.json() globally for routes that accept
// multipart/form-data — multer handles parsing those requests.
// For non-file routes (PUT, PATCH, DELETE) we still want JSON support:
app.use(express.json());

// ── Routes ──────────────────────────────────────────────────────────
app.use("/api/tasks", taskRoutes);

// ── Health check ────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({ message: "Task Manager API is running 🚀" });
});

// ── Global error handler ────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// ── MongoDB + Server ─────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/taskmanager";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  });