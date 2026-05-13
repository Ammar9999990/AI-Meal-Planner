import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Planner from "./pages/Planner";
import Tracker from "./pages/Tracker";
import Progress from "./pages/Progress";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/planner" element={<Planner />} />
            <Route path="/tracker" element={<Tracker />} />
            <Route path="/progress" element={<Progress />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-800/50 py-8 px-4 mt-8">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
            <div className="flex items-center gap-2">
              <span className="text-lg">🥦</span>
              <span className="font-display font-semibold text-gray-500">MealAI</span>
            </div>
            <p>Powered by Gemini AI · CalorieNinjas · Chart.js</p>
            <p>Your data is stored locally in your browser.</p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
