import ProgressChart from "../components/ProgressChart";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { Link } from "react-router-dom";

export default function Progress() {
  const [profile] = useLocalStorage("userProfile", null);

  return (
    <div className="max-w-4xl mx-auto px-4 pt-24 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-white">📈 Weekly Progress</h1>
          <p className="text-sm text-gray-400 mt-1">
            Log meals per day and track your weekly nutrition
          </p>
        </div>
        <Link to="/tracker" className="btn-outline text-sm">
          📊 Today's Tracker
        </Link>
      </div>

      {!profile && (
        <div className="glass-card p-5 mb-6 flex items-center gap-4">
          <span className="text-3xl">💡</span>
          <div>
            <p className="text-sm text-gray-200 font-medium">Set your targets</p>
            <p className="text-xs text-gray-400">
              <Link to="/planner" className="text-green-400 hover:text-green-300 underline">
                Generate a meal plan
              </Link>{" "}
              to set personalized calorie and macro targets.
            </p>
          </div>
        </div>
      )}

      <ProgressChart profile={profile} />
    </div>
  );
}
