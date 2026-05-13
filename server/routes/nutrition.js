import express from "express";
import {
  lookupNutrition,
  getMacrosForMeal,
  searchFoodsController,
} from "../controllers/nutritionController.js";

const router = express.Router();

// POST /api/nutrition/lookup
router.post("/lookup", lookupNutrition);

// POST /api/nutrition/macros
router.post("/macros", getMacrosForMeal);

// GET /api/nutrition/search?query=...
router.get("/search", searchFoodsController);

export default router;
