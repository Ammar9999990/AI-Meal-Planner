import { getNutritionData, getMealMacros, searchFoods } from "../services/nutritionService.js";

/**
 * POST /api/nutrition/lookup
 * Look up nutrition for a natural language query
 */
export async function lookupNutrition(req, res) {
  try {
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({ error: "query is required" });
    }

    const data = await getNutritionData(query);
    res.json({ success: true, foods: data });
  } catch (error) {
    console.error("[Nutrition] Lookup error:", error.message);
    res.status(500).json({ error: error.message || "Failed to lookup nutrition" });
  }
}

/**
 * POST /api/nutrition/macros
 * Get full macro breakdown for a list of ingredients
 */
export async function getMacrosForMeal(req, res) {
  try {
    const { ingredients } = req.body;

    if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({ error: "ingredients array is required" });
    }

    const macros = await getMealMacros(ingredients);
    res.json({ success: true, ...macros });
  } catch (error) {
    console.error("[Nutrition] Macros error:", error.message);
    res.status(500).json({ error: error.message || "Failed to calculate macros" });
  }
}

/**
 * GET /api/nutrition/search?query=chicken
 * Search for food items
 */
export async function searchFoodsController(req, res) {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ error: "query parameter is required" });
    }

    const results = await searchFoods(query);
    res.json({ success: true, results });
  } catch (error) {
    console.error("[Nutrition] Search error:", error.message);
    res.status(500).json({ error: error.message || "Failed to search foods" });
  }
}
