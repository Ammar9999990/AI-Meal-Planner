import express from "express";
import {
  generateMealPlanController,
  getAllergySubstitutionController,
} from "../controllers/mealPlanController.js";

const router = express.Router();

// POST /api/mealplan/generate
router.post("/generate", generateMealPlanController);

// POST /api/mealplan/substitution
router.post("/substitution", getAllergySubstitutionController);

export default router;
