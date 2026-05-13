import { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { useLocalStorage } from "../hooks/useLocalStorage";

ChartJS.register(
  CategoryScale, LinearScale, BarElement,
  LineElement, PointElement, Title, Tooltip, Legend, Filler
);

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DEFAULT_WEEK = DAYS.map((day) => ({
  day,
  calories: 0,
  protein: 0,
  carbs: 0,
  fat: 0,
  logged: false,
}));

export default function ProgressChart({ profile }) {
  const calTarget = profile?.caloricTarget || 2000;
  const [weekData, setWeekData] = useLocalStorage("weeklyProgress", DEFAULT_WEEK);
  const [editingDay, setEditingDay] = useState(null);
  const [chartType, setChartType] = useState("calories"); // "calories" | "macros"
  const [formValues, setFormValues] = useState({ calories: "", protein: "", carbs: "", fat: "" });

  const openEdit = (idx) => {
    setEditingDay(idx);
    setFormValues({
      calories: weekData[idx].calories || "",
      protein: weekData[idx].protein || "",
      carbs: weekData[idx].carbs || "",
      fat: weekData[idx].fat || "",
    });
  };

  const saveDay = () => {
    if (editingDay === null) return;
    setWeekData((prev) => {
      const updated = [...prev];
      updated[editingDay] = {
        ...updated[editingDay],
        calories: Number(formValues.calories) || 0,
        protein: Number(formValues.protein) || 0,
        carbs: Number(formValues.carbs) || 0,
        fat: Number(formValues.fat) || 0,
        logged: true,
      };
      return updated;
    });
    setEditingDay(null);
  };

  const resetWeek = () => setWeekData(DEFAULT_WEEK);

  // Chart.js configs
  const calorieChartData = {
    labels: DAYS,
    datasets: [
      {
        label: "Calories Consumed",
        data: weekData.map((d) => d.calories),
        backgroundColor: weekData.map((d) =>
          d.calories > calTarget
            ? "rgba(239,68,68,0.7)"
            : d.calories > 0
            ? "rgba(34,197,94,0.7)"
            : "rgba(55,65,81,0.6)"
        ),
        borderColor: weekData.map((d) =>
          d.calories > calTarget ? "#ef4444" : d.calories > 0 ? "#22c55e" : "#374151"
        ),
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      },
      {
        label: "Daily Target",
        data: Array(7).fill(calTarget),
        type: "line",
        borderColor: "rgba(248,204,58,0.7)",
        borderDash: [6, 4],
        borderWidth: 2,
        pointRadius: 0,
        fill: false,
        tension: 0,
      },
    ],
  };

  const macroChartData = {
    labels: DAYS,
    datasets: [
      {
        label: "Protein (g)",
        data: weekData.map((d) => d.protein),
        backgroundColor: "rgba(59,130,246,0.6)",
        borderColor: "#3b82f6",
        borderWidth: 2,
        borderRadius: 4,
        stack: "macros",
      },
      {
        label: "Carbs (g)",
        data: weekData.map((d) => d.carbs),
        backgroundColor: "rgba(234,179,8,0.6)",
        borderColor: "#eab308",
        borderWidth: 2,
        borderRadius: 4,
        stack: "macros",
      },
      {
        label: "Fat (g)",
        data: weekData.map((d) => d.fat),
        backgroundColor: "rgba(249,115,22,0.6)",
        borderColor: "#f97316",
        borderWidth: 2,
        borderRadius: 4,
        stack: "macros",
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: "#9ca3af", font: { size: 12, family: "Inter" } },
      },
      tooltip: {
        backgroundColor: "#1f2937",
        titleColor: "#f9fafb",
        bodyColor: "#d1d5db",
        borderColor: "#374151",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: { color: "#1f2937" },
        ticks: { color: "#6b7280", font: { size: 12 } },
      },
      y: {
        grid: { color: "#1f2937" },
        ticks: { color: "#6b7280", font: { size: 12 } },
        beginAtZero: true,
      },
    },
  };

  const stackedOptions = { ...chartOptions, scales: { ...chartOptions.scales, x: { ...chartOptions.scales.x, stacked: true }, y: { ...chartOptions.scales.y, stacked: true } } };

  const loggedDays = weekData.filter((d) => d.logged).length;
  const avgCalories = loggedDays > 0
    ? Math.round(weekData.filter((d) => d.logged).reduce((a, d) => a + d.calories, 0) / loggedDays)
    : 0;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Stats cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Days Logged", value: `${loggedDays}/7`, icon: "📅", color: "text-green-400" },
          { label: "Avg Calories", value: avgCalories || "—", icon: "🔋", color: "text-white" },
          { label: "Target", value: calTarget, icon: "🎯", color: "text-yellow-400" },
          {
            label: "On Track",
            value: `${weekData.filter((d) => d.logged && d.calories <= calTarget).length}/${loggedDays || "0"} days`,
            icon: "✅",
            color: "text-emerald-400",
          },
        ].map(({ label, value, icon, color }) => (
          <div key={label} className="glass-card p-4 text-center">
            <p className="text-2xl mb-1">{icon}</p>
            <p className={`text-xl font-bold font-display ${color}`}>{value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-display font-bold text-white">Weekly Progress</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setChartType("calories")}
              className={`text-xs px-3 py-1.5 rounded-lg transition-all ${chartType === "calories" ? "bg-green-500 text-white" : "btn-secondary"}`}
            >
              Calories
            </button>
            <button
              onClick={() => setChartType("macros")}
              className={`text-xs px-3 py-1.5 rounded-lg transition-all ${chartType === "macros" ? "bg-green-500 text-white" : "btn-secondary"}`}
            >
              Macros
            </button>
          </div>
        </div>
        <div className="h-64">
          {chartType === "calories" ? (
            <Bar data={calorieChartData} options={chartOptions} />
          ) : (
            <Bar data={macroChartData} options={stackedOptions} />
          )}
        </div>
      </div>

      {/* Log meals per day */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-white">Log Daily Meals</h3>
          <button onClick={resetWeek} className="text-xs text-red-400 hover:text-red-300 transition-colors">
            Reset Week
          </button>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {weekData.map((d, i) => (
            <button
              key={d.day}
              onClick={() => openEdit(i)}
              className={`flex flex-col items-center p-2 rounded-xl border transition-all text-center ${
                d.logged
                  ? d.calories > calTarget
                    ? "border-red-700/50 bg-red-900/20 hover:bg-red-900/30"
                    : "border-green-700/50 bg-green-900/20 hover:bg-green-900/30"
                  : "border-gray-700/50 bg-gray-800/30 hover:bg-gray-700/30"
              }`}
            >
              <span className="text-xs font-medium text-gray-300">{d.day}</span>
              {d.logged ? (
                <span className={`text-xs font-bold mt-1 ${d.calories > calTarget ? "text-red-400" : "text-green-400"}`}>
                  {d.calories}
                </span>
              ) : (
                <span className="text-xl mt-1">+</span>
              )}
              {d.logged && <span className="text-xs text-gray-600">kcal</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Edit day modal */}
      {editingDay !== null && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="glass-card p-6 w-full max-w-sm animate-slide-up">
            <h3 className="font-display font-bold text-white text-lg mb-4">
              Log {DAYS[editingDay]}
            </h3>
            <div className="space-y-3">
              {[
                { key: "calories", label: "Calories", unit: "kcal", placeholder: calTarget },
                { key: "protein", label: "Protein", unit: "g", placeholder: profile?.macroTargets?.protein || 150 },
                { key: "carbs", label: "Carbohydrates", unit: "g", placeholder: profile?.macroTargets?.carbs || 200 },
                { key: "fat", label: "Fat", unit: "g", placeholder: profile?.macroTargets?.fat || 65 },
              ].map(({ key, label, unit, placeholder }) => (
                <div key={key}>
                  <label className="label">{label} ({unit})</label>
                  <input
                    type="number"
                    className="input-field"
                    placeholder={`e.g. ${placeholder}`}
                    value={formValues[key]}
                    onChange={(e) => setFormValues((f) => ({ ...f, [key]: e.target.value }))}
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setEditingDay(null)} className="btn-secondary flex-1">Cancel</button>
              <button onClick={saveDay} className="btn-primary flex-1">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
