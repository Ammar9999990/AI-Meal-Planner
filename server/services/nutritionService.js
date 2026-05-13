import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const CALORIENINJAS_BASE_URL = "https://api.calorieninjas.com/v1";

const calorieninjasHeaders = {
  "X-Api-Key": process.env.CALORIENINJAS_API_KEY,
};

/**
 * Look up nutritional information for a natural language food query
 * e.g. "1 cup cooked chicken breast"
 */
export async function getNutritionData(query) {
  try {
    const response = await axios.get(
      `${CALORIENINJAS_BASE_URL}/nutrition`,
      { 
          params: { query },
          headers: calorieninjasHeaders 
      }
    );

    const items = response.data.items || [];
    return items.map((food) => ({
      foodName: food.name,
      servingQty: 1, // CalorieNinjas merges sizes into the name/results typically
      servingUnit: "serving",
      servingWeightGrams: food.serving_size_g,
      calories: Math.round(food.calories),
      protein: Math.round(food.protein_g * 10) / 10,
      carbs: Math.round(food.carbohydrates_total_g * 10) / 10,
      fat: Math.round(food.fat_total_g * 10) / 10,
      fiber: Math.round((food.fiber_g || 0) * 10) / 10,
      sodium: Math.round(food.sodium_mg || 0),
      sugar: Math.round((food.sugar_g || 0) * 10) / 10,
      thumbnail: null, // CalorieNinjas does not return images
    }));
  } catch (error) {
    console.error(
      "CalorieNinjas API error:",
      error.response?.data || error.message
    );

    // Fallback: return empty data if API fails
    return [
      {
        foodName: query,
        servingQty: 1,
        servingUnit: "serving",
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
        fiber: 0,
        error: "CalorieNinjas API unavailable",
      },
    ];
  }
}

/**
 * Get full macro breakdown for a complete meal
 * Pass an array of ingredient strings
 */
export async function getMealMacros(ingredients) {
  // CalorieNinjas accepts a single comma separated string
  const query = ingredients.join(", ");
  const foods = await getNutritionData(query);

  const totals = foods.reduce(
    (acc, food) => ({
      calories: acc.calories + (food.calories || 0),
      protein: acc.protein + (food.protein || 0),
      carbs: acc.carbs + (food.carbs || 0),
      fat: acc.fat + (food.fat || 0),
      fiber: acc.fiber + (food.fiber || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
  );

  return {
    foods,
    totals: {
      calories: Math.round(totals.calories),
      protein: Math.round(totals.protein * 10) / 10,
      carbs: Math.round(totals.carbs * 10) / 10,
      fat: Math.round(totals.fat * 10) / 10,
      fiber: Math.round(totals.fiber * 10) / 10,
    },
  };
}

/**
 * Search for food items by name (autocomplete fallback)
 * Since CalorieNinjas doesn't have a dedicated autocomplete endpoint,
 * we just run it against the nutrition endpoint.
 */
export async function searchFoods(query) {
  try {
    const response = await axios.get(
      `${CALORIENINJAS_BASE_URL}/nutrition`,
      {
        params: { query },
        headers: calorieninjasHeaders,
      }
    );

    const items = response.data.items || [];
    return items.map((item) => ({
      name: item.name,
      thumbnail: null,
    }));
  } catch (error) {
    console.error("CalorieNinjas search error:", error.message);
    return [];
  }
}
