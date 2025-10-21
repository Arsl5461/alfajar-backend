const express = require("express");
const app = express();
const PORT = 8083;

const connectDb = require("./config/db");
const route = require("./route/index");
const cors = require("cors");
const path = require("path");

// Connect to DB
connectDb();

// Middlewares
app.use(express.json());
app.use(cors());

// ✅ Serve static uploads folder BEFORE API routes
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// API Routes
app.use("/api/admin", route);

// Test route
app.get("/", (req, res) => {
  res.json("Hello from server");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
