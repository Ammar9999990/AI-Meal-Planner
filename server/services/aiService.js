import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

/**
 * Build a system prompt for Gemini to generate a 7-day pantry-aware meal plan
 */
function buildMealPlanSystemPrompt() {
  return `You are an expert nutritionist and chef specializing in personalized meal planning.
Your task is to create a complete 7-day meal plan that:
1. Uses the user's available pantry ingredients as the PRIMARY source of meals (pantry-aware planning)
2. Respects all dietary restrictions, allergies, and food preferences
3. Meets the user's caloric and macronutrient targets
4. Provides variety and balanced nutrition across the week
5. Generates a shopping list for any ADDITIONAL ingredients needed beyond the pantry

Always respond with valid JSON only. No markdown formatting blocks or backticks around the JSON.`;
}

/**
 * Generate a 7-day meal plan using Gemini API
 */
export async function generateMealPlan(profile) {
  const {
    goals,
    dietType,
    allergies,
    cuisinePreferences,
    caloricTarget,
    macroTargets,
    pantryIngredients,
  } = profile;

  const userPrompt = `Create a 7-day personalized meal plan for the following user profile:

Goals: ${goals.join(", ")}
Diet Type: ${dietType}
Allergies/Restrictions: ${allergies.length > 0 ? allergies.join(", ") : "None"}
Cuisine Preferences: ${cuisinePreferences.length > 0 ? cuisinePreferences.join(", ") : "Any"}
Daily Caloric Target: ${caloricTarget} calories
Macro Targets: Protein ${macroTargets.protein}g, Carbs ${macroTargets.carbs}g, Fat ${macroTargets.fat}g
Available Pantry Ingredients: ${pantryIngredients.length > 0 ? pantryIngredients.join(", ") : "Standard pantry staples"}

Return a JSON object with this exact structure:
{
  "days": [
    {
      "day": "Monday",
      "meals": {
        "breakfast": {
          "name": "Recipe Name",
          "ingredients": [{"item": "ingredient", "amount": "1", "unit": "cup"}],
          "instructions": ["Step 1", "Step 2"],
          "prepTime": 10,
          "cookTime": 15,
          "servings": 1,
          "estimatedCalories": 400,
          "estimatedMacros": {"protein": 20, "carbs": 45, "fat": 12},
          "usesPantryItems": ["pantry item used"]
        },
        "lunch": { ...same structure },
        "dinner": { ...same structure },
        "snack": { ...same structure }
      },
      "totalCalories": 2000
    }
  ],
  "shoppingList": [
    {"item": "ingredient name", "amount": "2", "unit": "lbs", "category": "Proteins"}
  ],
  "weeklyNotes": "Brief nutritional summary and tips for the week"
}

Make sure all 7 days (Monday through Sunday) are included. Maximize use of pantry ingredients.`;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userPrompt,
        config: {
            systemInstruction: buildMealPlanSystemPrompt(),
            responseMimeType: "application/json",
        }
    });

    const responseText = response.text;
    
    // Extract JSON from response
    let parsed;
    try {
      parsed = JSON.parse(responseText);
    } catch {
      // Try to extract JSON from potential markdown wrapper
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("Gemini returned non-JSON response");
      }
    }

    return parsed;
  } catch (error) {
      console.error("Gemini API Error:", error);
      throw error;
  }
}

/**
 * Get allergy-safe substitution for a specific ingredient
 */
export async function getAllergySubstitution(ingredient, allergies, dietType) {
  const prompt = `A recipe calls for "${ingredient}". 
The user has the following allergies/restrictions: ${allergies.join(", ")}.
Their diet type is: ${dietType}.

Suggest the best safe substitute for "${ingredient}" that:
1. Avoids all listed allergens
2. Maintains similar texture/flavor profile
3. Works in most cooking applications

Respond with JSON only:
{
  "original": "${ingredient}",
  "substitute": "substitute ingredient",
  "ratio": "1:1 (or specify different ratio)",
  "notes": "Brief explanation of how to use it"
}`;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
        }
    });

    const responseText = response.text;
    try {
      return JSON.parse(responseText);
    } catch {
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) return JSON.parse(jsonMatch[0]);
      throw new Error("Failed to parse substitution response");
    }
  } catch(error) {
      console.error("Gemini API Error:", error);
      throw error;
  }
}
