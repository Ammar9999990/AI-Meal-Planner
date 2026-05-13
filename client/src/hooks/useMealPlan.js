import { useState, useCallback } from "react";
import { generateMealPlan as generateMealPlanAPI } from "../services/api";
import { useLocalStorage } from "./useLocalStorage";

export function useMealPlan() {
  const [mealPlan, setMealPlan] = useLocalStorage("mealPlan", null);
  const [profile, setProfile] = useLocalStorage("userProfile", null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState("");

  const generate = useCallback(async (userProfile) => {
    setLoading(true);
    setError(null);
    setProgress("Sending your preferences to AI chef...");

    try {
      setProgress("Claude is crafting your personalized meal plan...");
      const result = await generateMealPlanAPI(userProfile);

      setProgress("Meal plan ready!");
      setMealPlan(result.mealPlan);
      setProfile(result.profile);
      return result;
    } catch (err) {
      const msg =
        err.response?.data?.error || err.message || "Failed to generate meal plan";
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
      setProgress("");
    }
  }, [setMealPlan, setProfile]);

  const clearPlan = useCallback(() => {
    setMealPlan(null);
  }, [setMealPlan]);

  return { mealPlan, profile, loading, error, progress, generate, clearPlan };
}
