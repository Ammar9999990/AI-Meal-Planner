import { generateMealPlan, getAllergySubstitution } from "../services/aiService.js";
import { getMealMacros } from "../services/nutritionService.js";

/**
 * POST /api/mealplan/generate
 * Generate a complete 7-day personalized meal plan
 */
export async function generateMealPlanController(req, res) {
  try {
    const profile = req.body;

    // Validate required fields
    if (!profile.goals || !profile.dietType || profile.caloricTarget === undefined) {
      return res.status(400).json({
        error: "Missing required profile fields: goals, dietType, caloricTarget",
      });
    }

    // Set defaults
    const normalizedProfile = {
      goals: profile.goals || ["maintenance"],
      dietType: profile.dietType || "standard",
      allergies: profile.allergies || [],
      cuisinePreferences: profile.cuisinePreferences || [],
      caloricTarget: profile.caloricTarget || 2000,
      macroTargets: profile.macroTargets || { protein: 150, carbs: 200, fat: 65 },
      pantryIngredients: profile.pantryIngredients || [],
    };

    console.log(`[MealPlan] Generating plan for goals: ${normalizedProfile.goals.join(", ")}`);

    const mealPlan = await generateMealPlan(normalizedProfile);

    // Optionally enrich first day's meals with real nutrition data
    // (We skip full enrichment to keep response fast; do per-meal lookup on demand)

    res.json({
      success: true,
      mealPlan,
      profile: normalizedProfile,
      generatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[MealPlan] Error:", error.message);
    res.status(500).json({ error: error.message || "Failed to generate meal plan" });
  }
}

/**
 * POST /api/mealplan/substitution
 * Get allergy-safe ingredient substitution
 */
export async function getAllergySubstitutionController(req, res) {
  try {
    const { ingredient, allergies, dietType } = req.body;

    if (!ingredient) {
      return res.status(400).json({ error: "ingredient is required" });
    }

    const substitution = await getAllergySubstitution(
      ingredient,
      allergies || [],
      dietType || "standard"
    );

    res.json({ success: true, substitution });
  } catch (error) {
    console.error("[Substitution] Error:", error.message);
    res.status(500).json({ error: error.message || "Failed to get substitution" });
  }
}
