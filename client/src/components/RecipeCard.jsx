import { useState } from "react";
import { getMacrosForMeal } from "../services/api";

const MEAL_TYPE_COLORS = {
  breakfast: "border-amber-500/40 bg-amber-500/5",
  lunch: "border-green-500/40 bg-green-500/5",
  dinner: "border-blue-500/40 bg-blue-500/5",
  snack: "border-purple-500/40 bg-purple-500/5",
};

export default function RecipeCard({ meal, onClose }) {
  const [nutritionData, setNutritionData] = useState(null);
  const [loadingNutrition, setLoadingNutrition] = useState(false);

  const fetchNutrition = async () => {
    if (nutritionData) return;
    setLoadingNutrition(true);
    try {
      const ingredientStrings = meal.ingredients?.map(
        (ing) => `${ing.amount} ${ing.unit} ${ing.item}`
      ) || [];
      const data = await getMacrosForMeal(ingredientStrings);
      setNutritionData(data);
    } catch (err) {
      console.error("Failed to fetch nutrition:", err);
    } finally {
      setLoadingNutrition(false);
    }
  };

  const colorClass = MEAL_TYPE_COLORS[meal.type] || "border-gray-700 bg-gray-900/30";

  return (
    <div className={`glass-card border ${colorClass} p-6 relative`}>
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-all"
        aria-label="Close recipe"
      >
        ✕
      </button>

      {/* Header */}
      <div className="mb-5 pr-8">
        <p className="text-xs font-medium uppercase tracking-wider text-gray-500 mb-1 capitalize">
          {meal.type} Recipe
        </p>
        <h2 className="text-xl font-display font-bold text-white">{meal.name}</h2>
        <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-400">
          <span>⏱ Prep: {meal.prepTime || "—"} min</span>
          <span>🔥 Cook: {meal.cookTime || "—"} min</span>
          <span>🍽 Serves: {meal.servings || 1}</span>
          <span>🔋 ~{meal.estimatedCalories} kcal</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Ingredients */}
        <div>
          <h3 className="text-sm font-semibold text-gray-200 mb-3 flex items-center gap-2">
            <span className="w-5 h-5 bg-green-500/20 rounded-md flex items-center justify-center text-xs">🥄</span>
            Ingredients
          </h3>
          <ul className="space-y-1.5">
            {meal.ingredients?.map((ing, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
                <span className="text-green-300 font-medium">
                  {ing.amount} {ing.unit}
                </span>
                <span>{ing.item}</span>
              </li>
            ))}
          </ul>

          {/* Pantry items used */}
          {meal.usesPantryItems?.length > 0 && (
            <div className="mt-4 p-3 rounded-xl bg-green-900/20 border border-green-800/30">
              <p className="text-xs font-medium text-green-400 mb-2">🏠 Uses your pantry:</p>
              <div className="flex flex-wrap gap-1">
                {meal.usesPantryItems.map((item) => (
                  <span key={item} className="tag-green text-xs">{item}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Instructions */}
        <div>
          <h3 className="text-sm font-semibold text-gray-200 mb-3 flex items-center gap-2">
            <span className="w-5 h-5 bg-blue-500/20 rounded-md flex items-center justify-center text-xs">📋</span>
            Instructions
          </h3>
          <ol className="space-y-2">
            {meal.instructions?.map((step, i) => (
              <li key={i} className="flex gap-3 text-sm text-gray-300">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold text-gray-300">
                  {i + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Macro Summary */}
      <div className="mt-5 pt-5 border-t border-gray-700/50">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-gray-200">Estimated Macros</h3>
          <button
            onClick={fetchNutrition}
            disabled={loadingNutrition}
            className="text-xs btn-outline py-1.5 px-3"
          >
            {loadingNutrition ? (
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 border border-green-400/30 border-t-green-400 rounded-full animate-spin" />
                Fetching...
              </span>
            ) : nutritionData ? "✓ CalorieNinjas Data" : "Get Real Nutrition Data"}
          </button>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {[
            { label: "Calories", value: nutritionData ? nutritionData.totals.calories : meal.estimatedCalories, unit: "kcal", color: "text-white", bg: "bg-gray-800" },
            { label: "Protein", value: nutritionData ? nutritionData.totals.protein : meal.estimatedMacros?.protein, unit: "g", color: "text-blue-400", bg: "bg-blue-900/20" },
            { label: "Carbs", value: nutritionData ? nutritionData.totals.carbs : meal.estimatedMacros?.carbs, unit: "g", color: "text-yellow-400", bg: "bg-yellow-900/20" },
            { label: "Fat", value: nutritionData ? nutritionData.totals.fat : meal.estimatedMacros?.fat, unit: "g", color: "text-orange-400", bg: "bg-orange-900/20" },
          ].map(({ label, value, unit, color, bg }) => (
            <div key={label} className={`${bg} rounded-xl p-3 text-center border border-gray-700/30`}>
              <p className={`text-lg font-bold ${color}`}>{value ?? "—"}</p>
              <p className="text-xs text-gray-400">{unit}</p>
              <p className="text-xs text-gray-500 mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {nutritionData && (
          <p className="text-xs text-green-400/70 mt-2 text-right">✓ Powered by CalorieNinjas</p>
        )}
      </div>
    </div>
  );
}
