import { useState } from "react";
import { Link } from "react-router-dom";
import PreferenceForm from "../components/PreferenceForm";
import MealPlanGrid from "../components/MealPlanGrid";
import ShoppingList from "../components/ShoppingList";
import { useMealPlan } from "../hooks/useMealPlan";

const TABS = ["Meal Plan", "Shopping List"];

export default function Planner() {
  const { mealPlan, profile, clearPlan } = useMealPlan();
  const [tab, setTab] = useState("Meal Plan");
  const [showForm, setShowForm] = useState(!mealPlan);

  return (
    <div className="max-w-5xl mx-auto px-4 pt-24 pb-16">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-white">
            {mealPlan ? "🥗 Your Meal Plan" : "🍽 Create Meal Plan"}
          </h1>
          {profile && (
            <p className="text-sm text-gray-400 mt-1">
              {profile.dietType} diet · {profile.caloricTarget} kcal/day ·{" "}
              {profile.goals?.join(", ")}
            </p>
          )}
        </div>

        {mealPlan && (
          <div className="flex gap-2">
            <button
              onClick={() => setShowForm(!showForm)}
              className="btn-secondary text-sm"
            >
              {showForm ? "← View Plan" : "✏️ Edit Preferences"}
            </button>
            <button
              onClick={() => { clearPlan(); setShowForm(true); }}
              className="text-sm text-red-400 hover:text-red-300 px-3 py-2 rounded-xl hover:bg-red-900/20 transition-all"
            >
              🗑 Clear
            </button>
          </div>
        )}
      </div>

      {/* Form or Plan view */}
      {showForm || !mealPlan ? (
        <PreferenceForm />
      ) : (
        <>
          {/* Tabs */}
          <div className="flex gap-2 mb-6 border-b border-gray-800/50 pb-1">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-4 py-2.5 text-sm font-medium rounded-t-lg transition-all ${
                  tab === t
                    ? "text-green-400 border-b-2 border-green-500"
                    : "text-gray-500 hover:text-gray-300"
                }`}
              >
                {t === "Meal Plan" ? "🥗 " : "🛒 "}{t}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-2">
              <Link to="/tracker" className="btn-outline text-xs py-1.5 px-3">
                📊 Track Today
              </Link>
            </div>
          </div>

          {tab === "Meal Plan" && <MealPlanGrid mealPlan={mealPlan} />}
          {tab === "Shopping List" && <ShoppingList mealPlan={mealPlan} />}
        </>
      )}
    </div>
  );
}
