import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";

import mealPlanRoutes from "./routes/mealPlan.js";
import nutritionRoutes from "./routes/nutrition.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json({ limit: "10mb" }));
app.use(morgan("dev"));

// ─── Routes ────────────────────────────────────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "AI Meal Planner API",
    timestamp: new Date().toISOString(),
    env: {
      aiConfigured: !!process.env.GEMINI_API_KEY,
      nutritionConfigured: !!process.env.CALORIENINJAS_API_KEY,
    },
  });
});

app.use("/api/mealplan", mealPlanRoutes);
app.use("/api/nutrition", nutritionRoutes);

// ─── Error Handling ────────────────────────────────────────────────────────────
app.use(notFoundHandler);
app.use(errorHandler);

// ─── Start Server ──────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════╗
║   🥗 AI Meal Planner Server           ║
║   Running on http://localhost:${PORT}    ║
╚═══════════════════════════════════════╝
  `);
  console.log(`Gemini API: ${process.env.GEMINI_API_KEY ? "✅ Configured" : "❌ Missing"}`);
  console.log(`CalorieNinjas: ${process.env.CALORIENINJAS_API_KEY ? "✅ Configured" : "❌ Missing"}`);
});

export default app;
