import { useState } from "react";
import { lookupNutrition } from "../services/api";
import { useLocalStorage } from "../hooks/useLocalStorage";

const MACRO_CONFIG = [
  { key: "calories", label: "Calories", unit: "kcal", color: "bg-white", textColor: "text-white", max: 2500 },
  { key: "protein", label: "Protein", unit: "g", color: "bg-blue-500", textColor: "text-blue-400", max: 200 },
  { key: "carbs", label: "Carbs", unit: "g", color: "bg-yellow-400", textColor: "text-yellow-400", max: 300 },
  { key: "fat", label: "Fat", unit: "g", color: "bg-orange-400", textColor: "text-orange-400", max: 100 },
  { key: "fiber", label: "Fiber", unit: "g", color: "bg-green-400", textColor: "text-green-400", max: 40 },
];

export default function MacroTracker({ profile }) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [todayLog, setTodayLog] = useLocalStorage("todayLog", []);

  const targets = profile?.macroTargets || { protein: 150, carbs: 200, fat: 65 };
  const calTarget = profile?.caloricTarget || 2000;

  const totals = todayLog.reduce(
    (acc, food) => ({
      calories: acc.calories + (food.calories || 0),
      protein: acc.protein + (food.protein || 0),
      carbs: acc.carbs + (food.carbs || 0),
      fat: acc.fat + (food.fat || 0),
      fiber: acc.fiber + (food.fiber || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
  );

  const search = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const data = await lookupNutrition(query);
      setResults(data.foods || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addFood = (food) => {
    setTodayLog((log) => [
      ...log,
      { ...food, id: Date.now(), loggedAt: new Date().toISOString() },
    ]);
    setResults([]);
    setQuery("");
  };

  const removeFood = (id) => setTodayLog((log) => log.filter((f) => f.id !== id));

  const clearLog = () => setTodayLog([]);

  const getPercent = (val, max) => Math.min(100, Math.round((val / max) * 100));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Macro rings summary */}
      <div className="glass-card p-5">
        <h2 className="text-lg font-display font-bold text-white mb-4">Today's Nutrition</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {MACRO_CONFIG.map(({ key, label, unit, textColor, color, max }) => {
            const target = key === "calories" ? calTarget : (targets[key] || max);
            const val = Math.round(totals[key] * 10) / 10;
            const pct = getPercent(val, target);
            const isOver = pct > 100;
            return (
              <div key={key} className="flex flex-col items-center">
                {/* Circular progress */}
                <div className="relative w-16 h-16 mb-2">
                  <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                    <circle cx="32" cy="32" r="26" fill="none" stroke="#1f2937" strokeWidth="6" />
                    <circle
                      cx="32" cy="32" r="26"
                      fill="none"
                      stroke={isOver ? "#ef4444" : color.replace("bg-", "").includes("-") ? "currentColor" : "#22c55e"}
                      strokeWidth="6"
                      strokeDasharray={`${(pct / 100) * 163.4} 163.4`}
                      strokeLinecap="round"
                      className={`${isOver ? "text-red-500" : textColor} transition-all duration-700`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className={`text-xs font-bold ${isOver ? "text-red-400" : textColor}`}>{pct}%</span>
                  </div>
                </div>
                <p className={`text-sm font-semibold ${textColor}`}>{val}{unit}</p>
                <p className="text-xs text-gray-500">{label}</p>
                <p className="text-xs text-gray-600">/ {target}{unit}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Food lookup */}
      <div className="glass-card p-5">
        <h3 className="text-base font-semibold text-white mb-3">Log Food</h3>
        <div className="flex gap-2 mb-4">
          <input
            className="input-field flex-1"
            placeholder="e.g. 2 scrambled eggs, 1 cup oatmeal..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && search()}
          />
          <button onClick={search} disabled={loading} className="btn-primary px-4">
            {loading ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : "Search"}
          </button>
        </div>

        {/* Search results */}
        {results.length > 0 && (
          <div className="space-y-2 mb-4">
            {results.map((food, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-xl bg-gray-800/60 border border-gray-700/50 hover:border-green-700/40 transition-all"
              >
                <div className="flex items-center gap-3">
                  {food.thumbnail && (
                    <img src={food.thumbnail} alt={food.foodName} className="w-10 h-10 rounded-lg object-cover" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-white capitalize">{food.foodName}</p>
                    <p className="text-xs text-gray-400">
                      {food.servingQty} {food.servingUnit} · {food.calories} kcal
                    </p>
                  </div>
                </div>
                <button onClick={() => addFood(food)} className="btn-outline text-xs py-1.5 px-3">
                  + Add
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Today's food log */}
        {todayLog.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-gray-300">Today's Log ({todayLog.length} items)</p>
              <button onClick={clearLog} className="text-xs text-red-400 hover:text-red-300 transition-colors">
                Clear all
              </button>
            </div>
            <div className="space-y-1.5 max-h-48 overflow-y-auto">
              {todayLog.map((food) => (
                <div
                  key={food.id}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-gray-800/40 border border-gray-700/30"
                >
                  <div className="flex items-center gap-2">
                    {food.thumbnail && (
                      <img src={food.thumbnail} alt={food.foodName} className="w-7 h-7 rounded-md object-cover" />
                    )}
                    <span className="text-sm text-gray-300 capitalize">{food.foodName}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-400">{food.calories} kcal</span>
                    <button
                      onClick={() => removeFood(food.id)}
                      className="text-xs text-gray-600 hover:text-red-400 transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {todayLog.length === 0 && results.length === 0 && (
          <p className="text-sm text-gray-600 text-center py-4">
            Search for foods to start tracking today's nutrition
          </p>
        )}
      </div>

      {/* Progress bars */}
      <div className="glass-card p-5">
        <h3 className="text-base font-semibold text-white mb-4">Macro Breakdown</h3>
        <div className="space-y-4">
          {[
            { key: "calories", label: "Calories", unit: "kcal", target: calTarget, barColor: "bg-gradient-to-r from-green-500 to-emerald-400" },
            { key: "protein", label: "Protein", unit: "g", target: targets.protein, barColor: "bg-gradient-to-r from-blue-500 to-blue-400" },
            { key: "carbs", label: "Carbohydrates", unit: "g", target: targets.carbs, barColor: "bg-gradient-to-r from-yellow-500 to-yellow-400" },
            { key: "fat", label: "Fat", unit: "g", target: targets.fat, barColor: "bg-gradient-to-r from-orange-500 to-orange-400" },
            { key: "fiber", label: "Fiber", unit: "g", target: 30, barColor: "bg-gradient-to-r from-green-600 to-teal-500" },
          ].map(({ key, label, unit, target, barColor }) => {
            const val = Math.round(totals[key] * 10) / 10;
            const pct = Math.min(100, (val / target) * 100);
            const isOver = val > target;
            return (
              <div key={key}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-gray-300 font-medium">{label}</span>
                  <span className={isOver ? "text-red-400" : "text-gray-400"}>
                    {val} / {target} {unit}
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className={`progress-fill ${isOver ? "bg-red-500" : barColor}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
