const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const cookieParser = require("cookie-parser");

// Load environment variables
dotenv.config();

// --- Import Routes ---
const authRoutes = require("./routes/auth");
const courseRoutes = require("./routes/courseRoutes"); // ✅ New public course routes
const adminRoutes = require("./routes/admin");         // ✅ New admin-only routes
const skillsRoutes = require("./routes/skills");       // ✅ Skills routes for modules
// --- Keep your existing routes ---
const usersRoutes = require("./routes/users");
const progressRoutes = require("./routes/progress");
const quizRoutes = require("./routes/quiz");
const certificatesRoutes = require("./routes/certificates");
const leaderboardRoutes = require("./routes/leaderboard");


const app = express();
const PORT = process.env.PORT || 5000;

// ===== Middleware =====
app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like mobile apps or curl requests)
      if (!origin) return callback(null, true);
      const allowedOrigins = [
        "http://localhost:3000",
        "http://localhost:3001",
        "http://localhost:3002",
        process.env.CLIENT_URL
      ].filter(Boolean);
      if (allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Serve static files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(
  "/quiz-data",
  express.static(path.join(__dirname, "../quiz-data"))
);


// ===== MongoDB Connection =====
mongoose
  .connect(
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/skill-learning-platform"
  )
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ===== Routes =====
app.use("/api", authRoutes);
app.use("/api/courses", courseRoutes); // ✅ UPDATED: Was /api/skills, now uses courseRoutes.js
app.use("/api/admin", adminRoutes);
app.use("/api/skills", skillsRoutes); // ✅ Skills routes for modules
// --- Keep your existing routes ---
app.use("/api/users", usersRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/certificates", certificatesRoutes);
app.use("/api/leaderboard", leaderboardRoutes);


// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running" });
});

// ===== Error Handling =====
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Something went wrong!",
    error:
      process.env.NODE_ENV === "development" ? err.message : "Internal server error",
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// ===== Start Server =====
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

module.exports = app;

