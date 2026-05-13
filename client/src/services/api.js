import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
  timeout: 120000, // 2 min for AI generation
});

// ─── Meal Plan ─────────────────────────────────────────────────────────────────
export const generateMealPlan = (profile) =>
  api.post("/mealplan/generate", profile).then((r) => r.data);

export const getAllergySubstitution = (ingredient, allergies, dietType) =>
  api
    .post("/mealplan/substitution", { ingredient, allergies, dietType })
    .then((r) => r.data);

// ─── Nutrition ─────────────────────────────────────────────────────────────────
export const lookupNutrition = (query) =>
  api.post("/nutrition/lookup", { query }).then((r) => r.data);

export const getMacrosForMeal = (ingredients) =>
  api.post("/nutrition/macros", { ingredients }).then((r) => r.data);

export const searchFoods = (query) =>
  api.get(`/nutrition/search?query=${encodeURIComponent(query)}`).then((r) => r.data);

// ─── Health Check ──────────────────────────────────────────────────────────────
export const checkHealth = () =>
  api.get("/health").then((r) => r.data);

export default api;
