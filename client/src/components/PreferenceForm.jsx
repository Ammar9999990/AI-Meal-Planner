import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMealPlan } from "../hooks/useMealPlan";

const GOALS = ["Weight Loss", "Muscle Gain", "Maintenance", "Heart Health", "Energy Boost"];
const DIET_TYPES = ["Standard", "Vegetarian", "Vegan", "Keto", "Paleo", "Mediterranean", "Gluten-Free"];
const ALLERGEN_OPTIONS = ["Gluten", "Dairy", "Nuts", "Shellfish", "Eggs", "Soy", "Fish", "Sesame"];
const CUISINE_OPTIONS = ["Italian", "Asian", "Mexican", "Mediterranean", "American", "Indian", "Middle Eastern", "Japanese"];

const STEPS = ["Health Goals", "Dietary Preferences", "Allergies & Pantry", "Calorie Targets"];

export default function PreferenceForm() {
  const navigate = useNavigate();
  const { generate, loading, error, progress } = useMealPlan();

  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    goals: [],
    dietType: "Standard",
    allergies: [],
    cuisinePreferences: [],
    caloricTarget: 2000,
    macroTargets: { protein: 150, carbs: 200, fat: 65 },
    pantryIngredients: [],
    pantryInput: "",
  });

  const toggle = (field, val) => {
    setForm((f) => ({
      ...f,
      [field]: f[field].includes(val)
        ? f[field].filter((x) => x !== val)
        : [...f[field], val],
    }));
  };

  const addPantryItem = () => {
    const item = form.pantryInput.trim();
    if (item && !form.pantryIngredients.includes(item)) {
      setForm((f) => ({
        ...f,
        pantryIngredients: [...f.pantryIngredients, item],
        pantryInput: "",
      }));
    }
  };

  const removePantryItem = (item) => {
    setForm((f) => ({
      ...f,
      pantryIngredients: f.pantryIngredients.filter((x) => x !== item),
    }));
  };

  const handleSubmit = async () => {
    const profile = {
      goals: form.goals.length > 0 ? form.goals : ["Maintenance"],
      dietType: form.dietType.toLowerCase(),
      allergies: form.allergies,
      cuisinePreferences: form.cuisinePreferences,
      caloricTarget: form.caloricTarget,
      macroTargets: form.macroTargets,
      pantryIngredients: form.pantryIngredients,
    };
    try {
      await generate(profile);
      navigate("/planner");
    } catch {
      // error shown below
    }
  };

  const canNext = () => {
    if (step === 0) return form.goals.length > 0;
    return true;
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Step indicators */}
      <div className="flex items-center gap-2 mb-8">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                i < step
                  ? "bg-green-500 text-white"
                  : i === step
                  ? "bg-green-500/20 border-2 border-green-500 text-green-400"
                  : "bg-gray-800 text-gray-500 border border-gray-700"
              }`}
            >
              {i < step ? "✓" : i + 1}
            </div>
            <span
              className={`text-xs hidden sm:block ${
                i === step ? "text-green-400 font-medium" : "text-gray-500"
              }`}
            >
              {s}
            </span>
            {i < STEPS.length - 1 && (
              <div
                className={`flex-1 h-0.5 rounded ${
                  i < step ? "bg-green-500" : "bg-gray-700"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="glass-card p-6 sm:p-8 animate-slide-up">
        {/* Step 0: Health Goals */}
        {step === 0 && (
          <div>
            <h2 className="section-title mb-1">What are your health goals?</h2>
            <p className="text-gray-400 text-sm mb-6">Select all that apply to personalize your meal plan.</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {GOALS.map((g) => (
                <button
                  key={g}
                  onClick={() => toggle("goals", g)}
                  className={`p-3 rounded-xl border text-sm font-medium text-left transition-all duration-200 ${
                    form.goals.includes(g)
                      ? "border-green-500/60 bg-green-500/10 text-green-300"
                      : "border-gray-700 bg-gray-800/40 text-gray-400 hover:border-gray-600 hover:text-gray-200"
                  }`}
                >
                  {g === "Weight Loss" && "⚖️ "}
                  {g === "Muscle Gain" && "💪 "}
                  {g === "Maintenance" && "🎯 "}
                  {g === "Heart Health" && "❤️ "}
                  {g === "Energy Boost" && "⚡ "}
                  {g}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 1: Diet Type & Cuisine */}
        {step === 1 && (
          <div>
            <h2 className="section-title mb-1">Dietary preferences</h2>
            <p className="text-gray-400 text-sm mb-6">Tell us about your diet type and cuisine preferences.</p>

            <label className="label">Diet Type</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
              {DIET_TYPES.map((d) => (
                <button
                  key={d}
                  onClick={() => setForm((f) => ({ ...f, dietType: d }))}
                  className={`p-2.5 rounded-xl border text-sm font-medium transition-all ${
                    form.dietType === d
                      ? "border-green-500/60 bg-green-500/10 text-green-300"
                      : "border-gray-700 bg-gray-800/40 text-gray-400 hover:border-gray-600"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>

            <label className="label">Cuisine Preferences <span className="text-gray-500 font-normal">(optional)</span></label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CUISINE_OPTIONS.map((c) => (
                <button
                  key={c}
                  onClick={() => toggle("cuisinePreferences", c)}
                  className={`p-2.5 rounded-xl border text-sm font-medium transition-all ${
                    form.cuisinePreferences.includes(c)
                      ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-300"
                      : "border-gray-700 bg-gray-800/40 text-gray-400 hover:border-gray-600"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Allergies & Pantry */}
        {step === 2 && (
          <div>
            <h2 className="section-title mb-1">Allergies & Pantry</h2>
            <p className="text-gray-400 text-sm mb-6">We'll avoid allergens and build meals around what you have.</p>

            <label className="label">Allergens to Avoid</label>
            <div className="flex flex-wrap gap-2 mb-6">
              {ALLERGEN_OPTIONS.map((a) => (
                <button
                  key={a}
                  onClick={() => toggle("allergies", a)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${
                    form.allergies.includes(a)
                      ? "border-red-500/60 bg-red-500/10 text-red-300"
                      : "border-gray-700 bg-gray-800/40 text-gray-400 hover:border-gray-600"
                  }`}
                >
                  {form.allergies.includes(a) ? "✕ " : "+ "}
                  {a}
                </button>
              ))}
            </div>

            <label className="label">Available Pantry Ingredients</label>
            <div className="flex gap-2 mb-3">
              <input
                className="input-field flex-1"
                placeholder="e.g. chicken breast, rice, broccoli..."
                value={form.pantryInput}
                onChange={(e) => setForm((f) => ({ ...f, pantryInput: e.target.value }))}
                onKeyDown={(e) => e.key === "Enter" && addPantryItem()}
              />
              <button onClick={addPantryItem} className="btn-primary px-4 py-2 text-sm">
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2 min-h-[40px]">
              {form.pantryIngredients.map((item) => (
                <span key={item} className="tag-green">
                  {item}
                  <button onClick={() => removePantryItem(item)} className="ml-1 hover:text-red-400">
                    ✕
                  </button>
                </span>
              ))}
              {form.pantryIngredients.length === 0 && (
                <span className="text-gray-600 text-sm">No pantry items added yet</span>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Calorie & Macro Targets */}
        {step === 3 && (
          <div>
            <h2 className="section-title mb-1">Calorie & Macro Targets</h2>
            <p className="text-gray-400 text-sm mb-6">Set your daily nutrition targets for the week.</p>

            <div className="mb-6">
              <label className="label">Daily Calorie Target: <span className="text-green-400">{form.caloricTarget} kcal</span></label>
              <input
                type="range" min="1200" max="4000" step="50"
                value={form.caloricTarget}
                onChange={(e) => setForm((f) => ({ ...f, caloricTarget: Number(e.target.value) }))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>1200</span><span>2600</span><span>4000</span>
              </div>
            </div>

            {[
              { key: "protein", label: "Protein", unit: "g", max: 300, color: "text-blue-400" },
              { key: "carbs", label: "Carbohydrates", unit: "g", max: 500, color: "text-yellow-400" },
              { key: "fat", label: "Fat", unit: "g", max: 200, color: "text-orange-400" },
            ].map(({ key, label, unit, max, color }) => (
              <div key={key} className="mb-4">
                <label className="label">
                  {label}: <span className={color}>{form.macroTargets[key]}{unit}</span>
                </label>
                <input
                  type="range" min="0" max={max} step="5"
                  value={form.macroTargets[key]}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      macroTargets: { ...f.macroTargets, [key]: Number(e.target.value) },
                    }))
                  }
                  className="w-full h-2 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            ))}

            {/* Summary card */}
            <div className="mt-6 p-4 rounded-xl bg-gray-800/50 border border-gray-700/50">
              <p className="text-xs text-gray-400 mb-2 font-medium uppercase tracking-wider">Your Profile Summary</p>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div><span className="text-gray-500">Goals:</span> <span className="text-gray-200">{form.goals.join(", ") || "—"}</span></div>
                <div><span className="text-gray-500">Diet:</span> <span className="text-gray-200">{form.dietType}</span></div>
                <div><span className="text-gray-500">Allergies:</span> <span className="text-gray-200">{form.allergies.join(", ") || "None"}</span></div>
                <div><span className="text-gray-500">Pantry:</span> <span className="text-gray-200">{form.pantryIngredients.length} items</span></div>
              </div>
            </div>

            {error && (
              <div className="mt-4 p-3 rounded-xl bg-red-900/30 border border-red-700/50 text-red-300 text-sm">
                ⚠️ {error}
              </div>
            )}
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-800/50">
          <button
            onClick={() => setStep((s) => s - 1)}
            disabled={step === 0}
            className="btn-secondary disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ← Back
          </button>

          {step < STEPS.length - 1 ? (
            <button
              onClick={() => setStep((s) => s + 1)}
              disabled={!canNext()}
              className="btn-primary"
            >
              Next →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="btn-primary flex items-center gap-2 min-w-[180px] justify-center"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  {progress || "Generating..."}
                </>
              ) : (
                "🥗 Generate Meal Plan"
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
