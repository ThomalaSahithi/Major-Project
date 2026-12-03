import express from "express";
import axios from "axios";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/auth.js";
import mlPredictor from "./utils/mlPredictor.js";

dotenv.config();

// CRITICAL: fail fast if MongoDB is not connected
mongoose.set("bufferCommands", false);

const app = express();
app.set("trust proxy", 1);

// Fix for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS - allow preview and localhost origins
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

// Security middleware - allow iframe embedding and inline event handlers in HTML
app.use(
  helmet({
    contentSecurityPolicy: false,
    frameguard: false,
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: false,
  })
);

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
});
app.use("/api", limiter);

// Auth routes
app.use("/api/auth", authRoutes);

// ML Prediction handler (uses external ML_API_URL if configured, otherwise built-in Node predictor)
async function handlePredict(req, res) {
  try {
    const symptoms = req.body?.symptoms;
    if (process.env.ML_API_URL) {
      const response = await axios.post(`${process.env.ML_API_URL}/predict`, {
        symptoms,
      });
      return res.json(response.data);
    }
    const result = mlPredictor.predict(symptoms);
    if (result.error) {
      return res.status(result.status || 400).json(result);
    }
    return res.json(result);
  } catch (error) {
    console.error("Prediction error:", error);
    return res.status(500).json({ error: "Prediction failed" });
  }
}

// ML API endpoints (same-origin for frontend chatbot)
const mlStatusPayload = () => ({
  status: "ok",
  message: "ML API ready",
  symptoms_count: mlPredictor.symptomList.length,
  diseases_count: mlPredictor.diseases.length,
});

app.get("/api/ml", (req, res) => res.json(mlStatusPayload()));
app.get("/api/ml/test", (req, res) => res.json(mlStatusPayload()));
app.get("/api/ml/symptoms", (req, res) =>
  res.json({ symptoms: mlPredictor.symptomList })
);
app.post("/api/ml/predict", handlePredict);
app.post("/api/ml/predict-disease", handlePredict);
app.post("/predict-disease", handlePredict);
app.post("/predict", handlePredict);
app.get("/symptoms", (req, res) =>
  res.json({ symptoms: mlPredictor.symptomList })
);

// Nearby Hospitals proxy with in-memory cache and safe fallback for Overpass 429/502
const hospitalCache = new Map();
const OVERPASS_MIRRORS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
];

app.get("/api/hospitals", async (req, res) => {
  const lat = Number(req.query.lat);
  const lng = Number(req.query.lng);
  const radiusKm = Math.min(Math.max(Number(req.query.radius) || 5, 1), 25);

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return res.status(400).json({ error: "Invalid coordinates", elements: [] });
  }

  const cacheKey = `${lat.toFixed(2)},${lng.toFixed(2)},${radiusKm}`;
  const cached = hospitalCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return res.json(cached.payload);
  }

  const radiusMeters = Math.round(radiusKm * 1000);
  const query = `[out:json][timeout:8];(node["amenity"~"hospital|clinic"](around:${radiusMeters},${lat},${lng});way["amenity"~"hospital|clinic"](around:${radiusMeters},${lat},${lng}););out center 40;`;

  for (const endpoint of OVERPASS_MIRRORS) {
    try {
      const response = await axios.post(
        endpoint,
        `data=${encodeURIComponent(query)}`,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Accept: "application/json",
            "User-Agent": "HealthAwarePlus/1.0",
          },
          timeout: 8000,
          validateStatus: () => true,
        }
      );

      if (
        response.status === 200 &&
        response.data &&
        typeof response.data === "object" &&
        Array.isArray(response.data.elements)
      ) {
        const payload = { elements: response.data.elements, source: "overpass" };
        hospitalCache.set(cacheKey, {
          payload,
          expiresAt: Date.now() + 10 * 60 * 1000,
        });
        return res.json(payload);
      }
    } catch {
      // Try next mirror or fall back cleanly
    }
  }

  const fallbackPayload = { elements: [], fallback: true };
  hospitalCache.set(cacheKey, {
    payload: fallbackPayload,
    expiresAt: Date.now() + 60 * 1000,
  });
  return res.json(fallbackPayload);
});

// Health route
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    message: "HealthAware+ Backend is running",
    database: mongoose.connection.readyState === 1 ? "mongodb" : "in-memory",
    timestamp: new Date().toISOString(),
  });
});

// Serve frontend static files
app.use(express.static(path.join(__dirname, "frontend")));

// Home page - serve frontend for all non-API GET routes (Express 5 compatible)
app.use((req, res, next) => {
  if (req.method === "GET" && !req.path.startsWith("/api")) {
    return res.sendFile(path.join(__dirname, "frontend", "index.html"));
  }
  next();
});

// Mongoose / database offline graceful fallback middleware
app.use((err, req, res, next) => {
  if (
    err.name === "MongooseError" ||
    err.name === "MongoNetworkError" ||
    (err.message && err.message.includes("buffering timed out"))
  ) {
    console.warn("[AI Studio] Database offline — returning mock empty response");
    if (req.method === "GET") {
      return res.json(
        req.path.endsWith("s") || req.path.endsWith("s/") ? [] : {}
      );
    }
    return res
      .status(503)
      .json({ error: "Service temporarily unavailable (database offline)" });
  }
  next(err);
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Something went wrong!",
    error: process.env.NODE_ENV === "development" ? err.message : {},
  });
});

// Connect DB optionally (non-blocking) and start server immediately on 0.0.0.0:3000
if (process.env.MONGODB_URI) {
  mongoose
    .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
    .then(() => console.log("✅ MongoDB connected"))
    .catch((err) =>
      console.warn(
        "⚠️ MongoDB not connected — using in-memory store:",
        err.message
      )
    );
} else {
  console.log("ℹ️ MONGODB_URI not set — running with in-memory auth store");
}

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 HealthAware+ server running on http://0.0.0.0:${PORT}`);
});
