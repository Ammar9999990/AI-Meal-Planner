import MacroTracker from "../components/MacroTracker";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { Link } from "react-router-dom";

export default function Tracker() {
  const [profile] = useLocalStorage("userProfile", null);

  return (
    <div className="max-w-3xl mx-auto px-4 pt-24 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-white">📊 Nutrition Tracker</h1>
          <p className="text-sm text-gray-400 mt-1">
            Log your meals and track daily calories & macros
          </p>
        </div>
        <Link to="/progress" className="btn-outline text-sm">
          📈 View Progress
        </Link>
      </div>

      {!profile && (
        <div className="glass-card p-5 mb-6 flex items-center gap-4">
          <span className="text-3xl">⚠️</span>
          <div>
            <p className="text-sm text-gray-200 font-medium">No profile set</p>
            <p className="text-xs text-gray-400">
              <Link to="/planner" className="text-green-400 hover:text-green-300 underline">
                Create a meal plan
              </Link>{" "}
              to set your calorie & macro targets first.
            </p>
          </div>
        </div>
      )}

      <MacroTracker profile={profile} />
    </div>
  );
}
