import { Link } from "react-router-dom";
import { useLocalStorage } from "../hooks/useLocalStorage";

const FEATURES = [
  { icon: "🎯", title: "Set Health Goals", desc: "Define your goals — weight loss, muscle gain, or maintenance." },
  { icon: "🥦", title: "Enter Pantry Items", desc: "Tell us what's in your pantry and we'll build meals around it." },
  { icon: "🤖", title: "AI Meal Planning", desc: "Gemini AI generates a complete 7-day personalized meal plan." },
  { icon: "📊", title: "Track Macros", desc: "Log meals and track calories, protein, carbs, and fat daily." },
  { icon: "🛒", title: "Shopping List", desc: "Auto-generated list of only the ingredients you don't have." },
  { icon: "📈", title: "Weekly Progress", desc: "Chart your progress and stay motivated all week long." },
];

const STATS = [
  { value: "7", label: "Day Meal Plans", icon: "📅" },
  { value: "4", label: "Meals Per Day", icon: "🍽" },
  { value: "∞", label: "Customizations", icon: "⚙️" },
  { value: "AI", label: "Powered Chef", icon: "🤖" },
];

export default function Home() {
  const [mealPlan] = useLocalStorage("mealPlan", null);

  return (
    <div className="min-h-screen">
      {/* Hero section */}
      <section className="relative pt-32 pb-24 px-4 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-900/30 border border-green-700/40 text-green-300 text-sm mb-6">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
            Powered by Gemini AI + CalorieNinjas
          </div>

          <h1 className="text-5xl sm:text-7xl font-display font-black text-white leading-tight mb-6">
            Your Personal{" "}
            <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              AI Meal
            </span>{" "}
            Planner
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Enter your dietary preferences, allergies, and pantry ingredients.
            Get a complete 7-day personalized meal plan — built around what you already have.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/planner"
              id="get-started-btn"
              className="btn-primary text-base px-8 py-4 text-center"
            >
              {mealPlan ? "🥗 View My Meal Plan" : "🚀 Generate My Meal Plan"}
            </Link>
            <Link
              to="/tracker"
              className="btn-secondary text-base px-8 py-4 text-center"
            >
              📊 Track Nutrition
            </Link>
          </div>

          {mealPlan && (
            <p className="mt-4 text-sm text-green-400/70">
              ✓ You have an active meal plan — pick up where you left off
            </p>
          )}
        </div>
      </section>

      {/* Stats row */}
      <section className="max-w-5xl mx-auto px-4 mb-20">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {STATS.map(({ value, label, icon }) => (
            <div key={label} className="glass-card p-5 text-center hover:border-green-800/40 transition-all">
              <p className="text-3xl mb-1">{icon}</p>
              <p className="text-3xl font-display font-black text-white">{value}</p>
              <p className="text-sm text-gray-500 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features grid */}
      <section className="max-w-5xl mx-auto px-4 pb-24">
        <h2 className="text-3xl font-display font-bold text-white text-center mb-3">
          Everything you need
        </h2>
        <p className="text-gray-400 text-center mb-10">A complete health tech platform in your browser.</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(({ icon, title, desc }, i) => (
            <div
              key={title}
              className="glass-card p-5 hover:border-green-800/40 hover:bg-gray-900/80 transition-all duration-300 group"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-green-500/20 to-emerald-500/10 border border-green-700/30 rounded-xl flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">
                {icon}
              </div>
              <h3 className="font-semibold text-white mb-1.5">{title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="inline-block glass-card p-8 max-w-lg">
            <p className="text-4xl mb-4">🧑‍🍳</p>
            <h2 className="text-2xl font-display font-bold text-white mb-3">
              Ready to eat healthier?
            </h2>
            <p className="text-gray-400 text-sm mb-5">
              Set your preferences once and get a complete personalized week of meals in under 60 seconds.
            </p>
            <Link to="/planner" className="btn-primary inline-block px-8 py-3">
              Start Planning →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
