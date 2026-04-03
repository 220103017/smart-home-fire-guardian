import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import leadsRouter from "./routes/leads.js";

dotenv.config();

const app = express();

/* ===== ALLOWED ORIGINS ===== */
const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:3001",
  "http://localhost:3002",
  "https://smart-home-fire-guardian.netlify.app",
];

/* ===== MIDDLEWARE ===== */
app.use(
  cors({
    origin: function (origin, callback) {
      // для Postman / серверных запросов / прямых запросов без origin
      if (!origin) {
        return callback(null, true);
      }

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);

app.use(express.json());

/* ===== ROUTES ===== */
app.get("/", (req, res) => {
  res.json({ message: "Smart Home Fire Guardian API is running 🚀" });
});

app.use("/api/leads", leadsRouter);

/* ===== PORT ===== */
const PORT = process.env.PORT || 5002;

/* ===== DB CONNECTION + SERVER START ===== */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ MongoDB connection error:", error.message);
  });

/* ===== GLOBAL ERROR HANDLER ===== */
process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection:", err);
});