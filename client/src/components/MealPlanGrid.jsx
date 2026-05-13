import { useState } from "react";
import RecipeCard from "./RecipeCard";

const MEAL_ICONS = { breakfast: "🌅", lunch: "☀️", dinner: "🌙", snack: "🍎" };
const MEAL_COLORS = {
  breakfast: "from-amber-500/20 to-orange-500/10 border-amber-700/30",
  lunch: "from-green-500/20 to-emerald-500/10 border-green-700/30",
  dinner: "from-blue-500/20 to-indigo-500/10 border-blue-700/30",
  snack: "from-purple-500/20 to-pink-500/10 border-purple-700/30",
};

export default function MealPlanGrid({ mealPlan }) {
  const [activeDay, setActiveDay] = useState(0);
  const [selectedMeal, setSelectedMeal] = useState(null);

  if (!mealPlan?.days) return null;

  const currentDay = mealPlan.days[activeDay];

  return (
    <div className="animate-fade-in">
      {/* Day tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
        {mealPlan.days.map((day, i) => (
          <button
            key={day.day}
            onClick={() => { setActiveDay(i); setSelectedMeal(null); }}
            className={`flex-shrink-0 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
              i === activeDay
                ? "bg-green-500 text-white shadow-lg shadow-green-900/30"
                : "bg-gray-800/60 text-gray-400 hover:bg-gray-700/60 hover:text-gray-200"
            }`}
          >
            {day.day.slice(0, 3)}
          </button>
        ))}
      </div>

      {/* Day summary bar */}
      <div className="glass-card p-4 mb-5 flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl">📅</span>
          <div>
            <p className="text-white font-semibold">{currentDay.day}</p>
            <p className="text-xs text-gray-400">
              ~{currentDay.totalCalories?.toLocaleString() || "—"} kcal total
            </p>
          </div>
        </div>
        <div className="flex-1" />
        <div className="flex gap-3 text-xs text-gray-400">
          {["breakfast", "lunch", "dinner", "snack"].map((m) => (
            <span key={m} className="flex items-center gap-1">
              {MEAL_ICONS[m]}
              <span className="capitalize hidden sm:inline">{m}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Meals grid */}
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        {["breakfast", "lunch", "dinner", "snack"].map((mealType) => {
          const meal = currentDay.meals?.[mealType];
          if (!meal) return null;
          return (
            <div
              key={mealType}
              onClick={() => setSelectedMeal(selectedMeal?.name === meal.name ? null : { ...meal, type: mealType })}
              className={`meal-card bg-gradient-to-br ${MEAL_COLORS[mealType]} border`}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider flex items-center gap-1 mb-1">
                    {MEAL_ICONS[mealType]} {mealType}
                  </span>
                  <h3 className="font-semibold text-white text-sm leading-tight">{meal.name}</h3>
                </div>
                <span className="text-xs text-gray-400 bg-gray-900/50 px-2 py-1 rounded-lg ml-2 flex-shrink-0">
                  {meal.estimatedCalories} kcal
                </span>
              </div>

              {/* Macro pills */}
              <div className="flex gap-2 mt-3 flex-wrap">
                <span className="text-xs px-2 py-0.5 rounded-full bg-blue-900/40 text-blue-300 border border-blue-800/50">
                  P: {meal.estimatedMacros?.protein}g
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-900/40 text-yellow-300 border border-yellow-800/50">
                  C: {meal.estimatedMacros?.carbs}g
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-orange-900/40 text-orange-300 border border-orange-800/50">
                  F: {meal.estimatedMacros?.fat}g
                </span>
              </div>

              {/* Pantry indicators */}
              {meal.usesPantryItems?.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {meal.usesPantryItems.slice(0, 3).map((item) => (
                    <span key={item} className="text-xs px-1.5 py-0.5 bg-green-900/30 text-green-400 rounded border border-green-800/40">
                      🏠 {item}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-1 mt-3 text-xs text-gray-500">
                <span>⏱ {(meal.prepTime || 0) + (meal.cookTime || 0)} min</span>
                <span className="mx-1">·</span>
                <span>{meal.servings} serving{meal.servings > 1 ? "s" : ""}</span>
                <span className="ml-auto text-green-500">
                  {selectedMeal?.name === meal.name ? "▲ Less" : "▼ Recipe"}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Expanded Recipe Card */}
      {selectedMeal && (
        <div className="animate-slide-up">
          <RecipeCard meal={selectedMeal} onClose={() => setSelectedMeal(null)} />
        </div>
      )}

      {/* Weekly notes */}
      {mealPlan.weeklyNotes && (
        <div className="glass-card p-4 mt-4">
          <p className="text-xs font-medium text-green-400 uppercase tracking-wider mb-2">🧑‍⚕️ Nutritionist Notes</p>
          <p className="text-sm text-gray-300 leading-relaxed">{mealPlan.weeklyNotes}</p>
        </div>
      )}
    </div>
  );
}
